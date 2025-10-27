
import * as React from "react";
import { Card, CardProps } from "@/core/components/molecules/card";

export interface CardListProps {
  cards: CardProps[];
}

export function CardList({ cards }: CardListProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
      {cards.map((card, index) => (
        <Card key={index} {...card} />
      ))}
    </div>
  );
}
