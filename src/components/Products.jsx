const products = [
  {
    id: 1,
    name: '',
    href: '#',
    price: 'Carton',
    imageSrc: 'carton.jpg',
    imageAlt: 'Carton',
  },
  {
    id: 2,
    name: '',
    href: '#',
    price: 'School Works',
    imageSrc: 'diary.jpg',
    imageAlt: 'School Works',
  },
  {
    id: 3,
    name: '',
    href: '#',
    price: 'Paper Bags',
    imageSrc: 'bag.jpg',
    imageAlt: 'PaperBags',
  },
  {
    id: 4,
    name: '',
    href: '#',
    price: 'Posters',
    imageSrc: 'poster.jpg',
    imageAlt: 'Posters',
  },
  
]

export default function Example() {
  return (
    <div className="bg-gradient-to-r from-yellow-300 to-orange-800">
      <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6 sm:py-44 lg:max-w-7xl lg:px-8">
        <h2 className="sr-only">Products</h2>

        <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 xl:gap-x-8 ">
          {products.map((product) => (
            <a key={product.id} href={product.href} className="group">
              <img
                alt={product.imageAlt}
                src={product.imageSrc}
                className="aspect-square w-full border-4 border-black  
                rounded-lg bg-gray-200 object-cover group-hover:opacity-65 xl:aspect-7/8"w
              />
              <h3 className="mt-4 text-sm text-gray-700 text-center">{product.name}</h3>
              <p className="mt-1 text-lg font-medium text-center text-black">{product.price}</p>
            </a>
          ))}
        </div>
      </div>
    </div>
  )
}