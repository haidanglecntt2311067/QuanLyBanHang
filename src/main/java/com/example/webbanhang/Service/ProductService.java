package com.example.webbanhang.Service;
import com.example.webbanhang.Dto.ProductRequestDto;
import java.util.List;


public interface ProductService {
    List<ProductRequestDto> getAllProducts();
    ProductRequestDto getProductbyId(Long id);
    ProductRequestDto saveProduct(ProductRequestDto dto);
    ProductRequestDto toggleStatus(Long id);
    long getProductsCount();
}
