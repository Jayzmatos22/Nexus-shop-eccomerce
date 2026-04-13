// 1. A interface molde dos produtos da FakeStoreAPI (ela é diferente da DummyJSON, então a gente tem que traduzir)
export interface FakeStoreProduct {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: {
    rate: number;
    count: number;
  };
}

// "Molde" dos dados da DummyJSON)
interface DummyJsonProduct {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  thumbnail: string;
  rating: number; 
}

// Função que busca os produtos da FakeStoreAPI e traduz para o nosso molde interno (FakeStoreProduct)
export async function fetchFakeStoreProducts(): Promise<FakeStoreProduct[]> {
  const response = await fetch('https://dummyjson.com/products');
  
  if (!response.ok) {
    throw new Error('Erro ao buscar produtos na API');
  }
  
  const data = await response.json();

  // Traduz os dados da DummyJSON para o formato FakeStoreProduct que a gente usa no app
  const translatedProducts: FakeStoreProduct[] = data.products.map((item: DummyJsonProduct) => ({
    id: item.id,
    title: item.title,
    price: item.price,
    description: item.description,
    category: item.category,
    image: item.thumbnail, 
    rating: {
      rate: item.rating,
      count: Math.floor(Math.random() * 300) + 10 
    }
  }));

  return translatedProducts;
}