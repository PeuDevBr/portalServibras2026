import { createContext, useCallback, useState } from 'react'

import {
  deleteProductAcess,
  setArchivedProductsAcess,
  setProductsAcess,
  updateProductAcess,
} from '@/services/dataAcess/productsAcess'

import { SortFilteredList } from './sortFilteredList'

interface Product {
  name: string
  code: string
  brand: string
  subject: string
  model?: string
  title?: string
  url?: string
}

interface NewListFormData {
  textInput: string
}

interface ProductsContextType {
  productsList: Product[]
  createProduct: (data: Product) => void
  updateProduct: (data: Product) => void
  deleteProduct: (code: string) => void
  setFilteredList: (textInput: NewListFormData) => void
}

interface ProductsContextProviderProps {
  children: React.ReactNode
}

export const ProductsContext = createContext({} as ProductsContextType)

export function ProductsContextProvider({
  children,
}: ProductsContextProviderProps) {
  const [productsList, setProductsList] = useState<Product[]>([])

  // Função reutilizável para obter lista do localStorage
  const getProductsFromLocalStorage = useCallback((): Product[] => {
    const jsonData = localStorage.getItem('productsList')
    return jsonData ? JSON.parse(jsonData) : []
  }, [])

  // Função para salvar lista no localStorage
  const saveProductsToLocalStorage = useCallback((products: Product[]) => {
    localStorage.setItem('productsList', JSON.stringify(products))
  }, [])

  // Função para filtrar lista de produtos
  const setFilteredList = ({ textInput }: NewListFormData) => {
    const searchText = textInput.toLowerCase().trim()
    const listToFilter = getProductsFromLocalStorage()

    if (searchText !== '') {
      const filteredList = listToFilter.filter((product) =>
        Object.values(product).some(
          (value) =>
            typeof value === 'string' &&
            value.toLowerCase().includes(searchText),
        ),
      )

      const reverseFilteredList = filteredList
      const sortedList = SortFilteredList(reverseFilteredList);
      
      setProductsList(sortedList);
      window.scrollTo(0, 0)
    }
  }

  // Função para criar produto
  const createProduct = (data: Product) => {
    const newProduct: Product = {
      ...data,
      model: data.model || '',
      title: data.title || '',
      url: data.url || '',
    }

    const currentList = getProductsFromLocalStorage()
    const updatedList = [...currentList, newProduct]

    setProductsList(updatedList)
    saveProductsToLocalStorage(updatedList)

    // Atualiza via serviço externo
    setProductsAcess(newProduct, data.code)
  }

  // Função para atualizar produto
  const updateProduct = (updatedProduct: Product) => {
    const currentList = getProductsFromLocalStorage()

    const updatedList = currentList.map((product) =>
      product.code === updatedProduct.code ? updatedProduct : product,
    )

    setProductsList(updatedList)
    saveProductsToLocalStorage(updatedList)

    // Refaz a filtragem da lista de produtos com o texto digitado anteriormente
    const textInput = localStorage.getItem('textInput')
    if (textInput) setFilteredList({ textInput })

    // Atualiza via serviço externo
    updateProductAcess(updatedProduct, updatedProduct.code)
  }

  // Função para deletar produto
  const deleteProduct = (code: string) => {
    const currentList = getProductsFromLocalStorage()
    const productToDelete = currentList.find((product) => product.code === code)

    if (productToDelete) {
      setArchivedProductsAcess(productToDelete, productToDelete.code)

      const updatedList = currentList.filter((product) => product.code !== code)
      setProductsList(updatedList)
      saveProductsToLocalStorage(updatedList)

      // Deleta via serviço externo
      deleteProductAcess(code)
    }
  }

  return (
    <ProductsContext.Provider
      value={{
        productsList,
        createProduct,
        updateProduct,
        deleteProduct,
        setFilteredList,
      }}
    >
      {children}
    </ProductsContext.Provider>
  )
}

/* import {
  deleteProductAcess,
  setArchivedProductsAcess,
  setProductsAcess,
  updateProductAcess,
} from "@/services/dataAcess/productsAcess";
import { createContext, useState } from "react";

interface productProps {
  name: string;
  code: string;
  brand: string;
  subject: string;
  model?: string;
  title?: string;
  url?: string;
}

interface NewListFormData {
  textInput: string;
}

interface ProductsContextType {
  productsList: productProps[];
  createProduct: (data: productProps) => void;
  updateProduct: (data: productProps) => void;
  deleteProduct: (code: string) => void;
  setFilteredList: (textInput: NewListFormData) => void;
}

interface OrdersContextProviderProps {
  children: React.ReactNode;
}

export const ProductsContext = createContext({} as ProductsContextType);

export function ProductsContextProvider({
  children,
}: OrdersContextProviderProps) {
  const [productsList, setProductsList] = useState<productProps[]>([]);

  function setFilteredList({ textInput }: NewListFormData) {
    const searchText = textInput.toLowerCase().trim();

    const jsonData = localStorage.getItem("productsList");

    if (jsonData) {
      const listToFilter = JSON.parse(jsonData);

      if (searchText !== "") {
        const filteredList = listToFilter.filter((product: productProps) => {
          return Object.values(product).some(
            (proprietyValue) =>
              typeof proprietyValue === "string" &&
              proprietyValue.toLowerCase().includes(searchText),
          );
        });

        setProductsList(filteredList.reverse());
        window.scrollTo(0, 0);
      }
    }
  }

  const createProduct = (data: productProps) => {
    const productToAdd = {
      brand: data.brand,
      code: data.code,
      name: data.name,
      subject: data.subject,
      model: data.model || "",
      title: data.title || "",
      url: data.url || "",
    };

    const jsonData = localStorage.getItem("productsList");

    if (jsonData) {
      const dataBaseList = JSON.parse(jsonData);

      const newProductList = [...dataBaseList, productToAdd];

      localStorage.setItem("productsList", JSON.stringify(newProductList));
    }
    setProductsList([productToAdd]);

    setProductsAcess(productToAdd, data.code);
  };

  const updateProduct = (product: productProps) => {
    const jsonData = localStorage.getItem("productsList");

    if (jsonData) {
      const productList = JSON.parse(jsonData);

      const replaceProduct = (
        updatedProductCode: string,
        updatedProduct: productProps,
      ) => {
        const updatedItems = productList.map((product: productProps) =>
          product.code === updatedProductCode ? updatedProduct : product,
        );
        return updatedItems;
      };

      const updatedItems = replaceProduct(product.code, product);

      setProductsList(updatedItems);

      localStorage.setItem("productsList", JSON.stringify(updatedItems));
      const text = localStorage.getItem("textInput");
      if (text !== null) {
        setFilteredList({ textInput: text });
      }
    }

    updateProductAcess(product, product.code);
  };

  const deleteProduct = (code: string) => {
    const jsonData = localStorage.getItem("productsList");

    if (jsonData) {
      const dataBaseList = JSON.parse(jsonData);

      const productToDelete = dataBaseList.filter(
        (product: productProps) => product.code === code,
      );

      setArchivedProductsAcess(productToDelete[0], productToDelete[0].code);

      const newDataBaseList = dataBaseList.filter(
        (product: productProps) => product.code !== code,
      );

      const newProductList = productsList.filter(
        (product: productProps) => product.code !== code,
      );

      setProductsList(newProductList);
      localStorage.setItem("productsList", JSON.stringify(newDataBaseList));
    }

    deleteProductAcess(code);
  };

  return (
    <ProductsContext.Provider
      value={{
        productsList,
        createProduct,
        updateProduct,
        deleteProduct,
        setFilteredList,
      }}
    >
      {children}
    </ProductsContext.Provider>
  );
} */
