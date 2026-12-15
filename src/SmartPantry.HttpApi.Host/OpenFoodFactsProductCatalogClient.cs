using System;
using System.Collections.Generic;
using System.Net;
using System.Net.Http;
using System.Net.Http.Json;
using System.Text.Json;
using System.Text.Json.Serialization;
using System.Threading.Tasks;
using SmartPantry.Products;
using SmartPantry.Products.Barcode;
using Volo.Abp;

namespace SmartPantry.HttpApi.Host;

public class OpenFoodFactsProductCatalogClient : IExternalProductCatalogClient
{
    public const string RateLimitErrorCode = "SmartPantry:RateLimitExceeded";
    public const string ServiceUnavailableErrorCode = "SmartPantry:ExternalServiceUnavailable";

    private readonly HttpClient _httpClient;

    public OpenFoodFactsProductCatalogClient(HttpClient httpClient)
    {
        _httpClient = httpClient;
    }

    public async Task<ExternalProductDto?> GetByBarcodeAsync(string barcode)
    {
        string url = $"api/v3/product/{barcode}";

        HttpResponseMessage response;
        try
        {
            response = await _httpClient.GetAsync(url);
        }
        catch (HttpRequestException ex)
        {
            throw new UserFriendlyException(
                "El servicio externo no está disponible. Intente más tarde.",
                ServiceUnavailableErrorCode,
                innerException: ex);
        }
        catch (TaskCanceledException ex)
        {
            throw new UserFriendlyException(
                "El servicio externo no está disponible. Intente más tarde.",
                ServiceUnavailableErrorCode,
                innerException: ex);
        }

        if (response.StatusCode == HttpStatusCode.NotFound || response.StatusCode == HttpStatusCode.BadRequest)
        {
            return null;
        }

        if (response.StatusCode == (HttpStatusCode)429)
        {
            throw new UserFriendlyException(
                "Se ha superado el límite de solicitudes a Open Food Facts. Intente más tarde.",
                RateLimitErrorCode);
        }

        if ((int)response.StatusCode >= 500)
        {
            throw new UserFriendlyException(
                "El servicio externo no está disponible. Intente más tarde.",
                ServiceUnavailableErrorCode);
        }

        response.EnsureSuccessStatusCode();

        var externalApiResponse = await response.Content.ReadFromJsonAsync<OpenFoodFactsResponseDto>();

        if (externalApiResponse == null || externalApiResponse.Product == null)
        {
            return null;
        }

        var p = externalApiResponse.Product;

        string nutrients;
        if (p.Nutriments != null)
        {
            var parts = new List<string>();
            var culture = System.Globalization.CultureInfo.InvariantCulture;
            if (GetDouble(p.Nutriments, "energy-kcal_100g") is double kcal)
                parts.Add($"Energía: {kcal.ToString(culture)} kcal/100g");
            if (GetDouble(p.Nutriments, "fat_100g") is double fat)
                parts.Add($"Grasas: {fat.ToString(culture)} g/100g");
            if (GetDouble(p.Nutriments, "sugars_100g") is double sugars)
                parts.Add($"Azúcares: {sugars.ToString(culture)} g/100g");
            if (GetDouble(p.Nutriments, "proteins_100g") is double proteins)
                parts.Add($"Proteínas: {proteins.ToString(culture)} g/100g");
            if (GetDouble(p.Nutriments, "salt_100g") is double salt)
                parts.Add($"Sal: {salt.ToString(culture)} g/100g");
            nutrients = parts.Count > 0 ? string.Join(", ", parts) : "No se tiene información nutricional sobre el producto";
        }
        else
        {
            nutrients = "No se tiene información nutricional sobre el producto";
        }

        // Normalizar Nutri-Score (solo aceptar A-E; ignorar "unknown" o "not-applicable")
        string? nutriScore = null;
        if (!string.IsNullOrWhiteSpace(p.NutriScoreGrade))
        {
            var grado = p.NutriScoreGrade.Trim().ToUpperInvariant();
            if (grado is "A" or "B" or "C" or "D" or "E")
            {
                nutriScore = grado;
            }
        }

        // Normalizar NOVA (solo aceptar 1 a 4)
        int? novaGroup = p.NovaGroup is >= 1 and <= 4 ? p.NovaGroup : null;

        // Priorizar ingredientes en español si existen, sino el texto general
        var ingredientes = !string.IsNullOrWhiteSpace(p.IngredientsTextEs)
            ? p.IngredientsTextEs.Trim()
            : (!string.IsNullOrWhiteSpace(p.IngredientsText) ? p.IngredientsText.Trim() : null);

        // Limpiar prefijos de idioma en alérgenos (ej: "en:milk, es:gluten" -> "milk, gluten")
        string? alergenos = null;
        if (!string.IsNullOrWhiteSpace(p.Allergens))
        {
            var listaLimpia = new List<string>();
            foreach (var item in p.Allergens.Split(',', StringSplitOptions.RemoveEmptyEntries))
            {
                var limpio = item.Trim();
                var indiceDosPuntos = limpio.IndexOf(':');
                if (indiceDosPuntos >= 0 && indiceDosPuntos + 1 < limpio.Length)
                {
                    limpio = limpio[(indiceDosPuntos + 1)..];
                }
                if (!string.IsNullOrWhiteSpace(limpio))
                {
                    listaLimpia.Add(limpio);
                }
            }
            if (listaLimpia.Count > 0)
            {
                alergenos = string.Join(", ", listaLimpia);
            }
        }

        var imagen = !string.IsNullOrWhiteSpace(p.ImageFrontUrl)
            ? p.ImageFrontUrl.Trim()
            : (!string.IsNullOrWhiteSpace(p.ImageUrl) ? p.ImageUrl.Trim() : null);

        return new ExternalProductDto
        {
            Barcode = barcode,
            Name = !string.IsNullOrWhiteSpace(p.ProductName) ? p.ProductName.Trim() : "No se tiene información sobre el nombre del producto",
            Brand = !string.IsNullOrWhiteSpace(p.Brands) ? p.Brands.Trim() : "No se tiene información sobre la marca del producto",
            Quantity = !string.IsNullOrWhiteSpace(p.Quantity) ? p.Quantity.Trim() : "No se tiene información sobre la cantidad del producto",
            ImageUrl = imagen,
            Nutrients = nutrients,
            Categorias = !string.IsNullOrWhiteSpace(p.Categories) ? p.Categories.Trim() : null,
            Ingredientes = ingredientes,
            Alergenos = alergenos,
            NutriScore = nutriScore,
            NovaGroup = novaGroup
        };
    }

    private static double? GetDouble(
        Dictionary<string, JsonElement> dict,
        string key)
    {
        if (dict.TryGetValue(key, out var element) &&
            element.ValueKind == JsonValueKind.Number &&
            element.TryGetDouble(out var value))
        {
            return value;
        }
        return null;
    }
}

internal class OpenFoodFactsResponseDto
{
    [JsonPropertyName("status")]
    public string? Status { get; set; }

    [JsonPropertyName("product")]
    public OpenFoodFactsProductDto? Product { get; set; }
}

internal class OpenFoodFactsProductDto
{
    [JsonPropertyName("code")]
    public string? Code { get; set; }

    [JsonPropertyName("product_name")]
    public string? ProductName { get; set; }

    [JsonPropertyName("brands")]
    public string? Brands { get; set; }

    [JsonPropertyName("quantity")]
    public string? Quantity { get; set; }

    [JsonPropertyName("image_front_url")]
    public string? ImageFrontUrl { get; set; }

    [JsonPropertyName("image_url")]
    public string? ImageUrl { get; set; }

    [JsonPropertyName("categories")]
    public string? Categories { get; set; }

    [JsonPropertyName("ingredients_text")]
    public string? IngredientsText { get; set; }

    [JsonPropertyName("ingredients_text_es")]
    public string? IngredientsTextEs { get; set; }

    [JsonPropertyName("allergens")]
    public string? Allergens { get; set; }

    [JsonPropertyName("nutriscore_grade")]
    public string? NutriScoreGrade { get; set; }

    [JsonPropertyName("nova_group")]
    public int? NovaGroup { get; set; }

    [JsonPropertyName("nutriments")]
    public Dictionary<string, JsonElement>? Nutriments { get; set; }
}