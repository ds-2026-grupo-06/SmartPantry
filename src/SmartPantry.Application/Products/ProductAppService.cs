using System;
using System.Threading.Tasks;
using Volo.Abp;
using Volo.Abp.Application.Dtos;
using Volo.Abp.Application.Services;
using Volo.Abp.Domain.Repositories;
using SmartPantry.Products.Barcode;
using Volo.Abp.DependencyInjection;
using Microsoft.AspNetCore.Authorization;

namespace SmartPantry.Products;

[ExposeServices(typeof(IProductAppService), typeof(ProductsAppService))]
[Authorize]
public class ProductsAppService :
    CrudAppService<
        Product,
        ProductDto,
        Guid,
        PagedAndSortedResultRequestDto,
        CreateUpdateProductDto>,
    IProductAppService
{
    private readonly IRepository<Product, Guid> _repository;
    private readonly IExternalProductCatalogClient _externalCatalogClient; 

    public ProductsAppService(
        IRepository<Product, Guid> repository,
        IExternalProductCatalogClient externalCatalogClient) 
        : base(repository)
    {
        _repository = repository;
        _externalCatalogClient = externalCatalogClient;
    }

    public override async Task<ProductDto> CreateAsync(CreateUpdateProductDto input)
    {
        var normalizedBarcode = input.Barcode.Trim();

        var existingProduct = await _repository.FirstOrDefaultAsync(x => x.Barcode == normalizedBarcode);
        if (existingProduct != null)
        {
            throw new BusinessException("SmartPantry:DuplicateBarcode")
                .WithData("Barcode", normalizedBarcode);
        }
        var product = new Product(
            GuidGenerator.Create(),
            normalizedBarcode,
            input.Name,
            input.Brand,
            input.Quantity,
            input.ImageUrl,
            input.Nutrients,
            input.Categorias,
            input.Ingredientes,
            input.Alergenos,
            input.NutriScore,
            input.NovaGroup
        );

        await _repository.InsertAsync(product);

        return ObjectMapper.Map<Product, ProductDto>(product);
    }

    public override async Task<ProductDto> UpdateAsync(Guid id, CreateUpdateProductDto input)
    {
        var product = await _repository.GetAsync(id);

        product.UpdateDetails(input.Name, input.Brand, input.Quantity, input.ImageUrl, input.Nutrients, input.Categorias, input.Ingredientes, input.Alergenos, input.NutriScore, input.NovaGroup);

        await _repository.UpdateAsync(product);

        return ObjectMapper.Map<Product, ProductDto>(product);
    }


    public async Task<ExternalProductDto?> GetByBarcodeAsync(GetProductByBarcodeDto input)
    {
        var externalProduct = await _externalCatalogClient.GetByBarcodeAsync(input.Barcode);

        return externalProduct;
    }
}