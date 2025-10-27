
import * as React from "react";
import { Button } from "@/core/components/atoms/button";

export interface CardProps {
  title: string;
  description: string;
  imageUrl: string;
  buttonText: string;
  onButtonClick: () => void;
}

export function Card({ title, description, imageUrl, buttonText, onButtonClick }: CardProps) {
  return (
    <div className="border rounded-lg p-4 shadow-md">
      <img src={imageUrl} alt={title} className="w-full h-32 object-cover rounded-t-lg" />
      <div className="p-4">
        <h3 className="text-lg font-bold">{title}</h3>
        <p className="text-sm text-gray-600">{description}</p>
        <Button onClick={onButtonClick} className="mt-4">{buttonText}</Button>
      </div>
    </div>
  );
}
