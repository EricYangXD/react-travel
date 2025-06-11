import React from "react";
import { RouteComponentProps } from "react-router-dom";

interface MatchParams {
  id: string;
}

export const DetailPage: React.FC<RouteComponentProps<MatchParams>> = ({ match, location, history }) => {
  console.log(match.params.id);
  console.log(location);
  console.log(history);

  return <div>Detail Page id: {match.params.id}</div>;
};
