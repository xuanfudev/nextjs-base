import { DefaultLayout } from "@/core/components/templates/default-layout";
import { CardList } from "@/core/components/organisms/card-list";
import { CardProps } from "@/core/components/molecules/card";

export default function Home() {

  const cards: CardProps[] = [
    {
      title: "Card 1",
      description: "This is the first card.",
      imageUrl: "https://via.placeholder.com/150",
      buttonText: "Click Me",
      onButtonClick: () => alert("Button 1 clicked!"),
    },
    {
      title: "Card 2",
      description: "This is the second card.",
      imageUrl: "https://via.placeholder.com/150",
      buttonText: "Click Me",
      onButtonClick: () => alert("Button 2 clicked!"),
    },
    {
      title: "Card 3",
      description: "This is the third card.",
      imageUrl: "https://via.placeholder.com/150",
      buttonText: "Click Me",
      onButtonClick: () => alert("Button 3 clicked!"),
    },
  ];

  return (
    <DefaultLayout>
      <h2 className="text-2xl font-bold mb-4">Welcome to the Home Page</h2>
      <CardList cards={cards} />
    </DefaultLayout>
  );
}