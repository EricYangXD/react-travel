import React from "react";
import { useParams } from "react-router-dom";

export const DetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();

  return <div>Detail Page id: {id}</div>;
};
