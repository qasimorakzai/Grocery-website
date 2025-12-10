import thumb1 from "../assets/images/category-thumb-1.jpg";
import thumb2 from "../assets/images/category-thumb-2.jpg";
import thumb3 from "../assets/images/category-thumb-3.jpg";
import thumb4 from "../assets/images/category-thumb-4.jpg";
import thumb5 from "../assets/images/category-thumb-5.jpg";

const Card = ({ image, title }) => {
    return (
      <div className="flex flex-col items-center gap-4 cursor-pointer group">
        <div className="w-40 h-40 rounded-full overflow-hidden shadow-lg transition-transform duration-300 group-hover:scale-105">
          <img 
            src={image} 
            alt={title}
            className="w-full h-full object-cover"
          />
        </div>
        <h3 className="text-lg font-medium text-gray-800">{title}</h3>
      </div>
    );
  };
  
  // Example usage with all categories
  const CategorySection = () => {
    const categories = [
      { id: 1, title: "Fruits & Veges", image: thumb1 },
      { id: 2, title: "Breads & Sweets", image: thumb2 },
      { id: 3, title: "Fruits & Veges", image: thumb3 },
      { id: 4, title: "Beverages", image: thumb4 },
      { id: 5, title: "Meat Products", image: thumb5 }
    ];
  
    return (
      <div className="min-h-screen bg-white p-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-center mb-12">
            <h1 className="text-4xl font-bold text-gray-900 ml-16">Category</h1>
          </div>
          
          <div className="flex justify-start items-start gap-14  ml-28">
            {categories.map((category) => (
              <Card 
                key={category.id}
                image={category.image}
                title={category.title}
              />
            ))}
          </div>
        </div>
      </div>
    );
  };
  
  export default CategorySection;