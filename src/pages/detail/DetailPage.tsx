import React from "react";
import { useParams } from "react-router-dom";

type MatchParams = {
  id: string;
  product: string;
};

export const DetailPage: React.FC = () => {
  const { id } = useParams<MatchParams>();

  return <div>Detail Page id: {id}</div>;
};
