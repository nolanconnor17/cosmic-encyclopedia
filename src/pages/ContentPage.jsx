import { useParams, Link } from "react-router-dom";
import { cosmicData } from "../data/cosmicData";
import NavigateBackButton from "../components/NavigateBackButton";

function ContentPage() {
  const { category, id } = useParams();

  // 👉 DETAIL VIEW (when an ID exists)
  if (id) {
    const item = cosmicData.find(
      obj => obj.id === id && obj.category === category
    );

    if (!item) {
      return <p>Item not found 🌠</p>;
    }

    return (
      <div>
        <h2>{item.title}</h2>
        <p>{item.content}</p>
        <NavigateBackButton />
      </div>
    );
  }

  // 👉 CATEGORY LIST VIEW (no ID)
  const filteredItems = cosmicData.filter(
    obj => obj.category === category
  );

  return (
    <div>
      <h2>{category.toUpperCase()}</h2>

      <ul>
        {filteredItems.map(item => (
          <li key={item.id}>
            <Link to={`/${category}/${item.id}`}>
              {item.title}
            </Link>
          </li>
        ))}
      </ul>

      <NavigateBackButton />
    </div>
  );
}

export default ContentPage;