import React from "react";
import { useLocation, useNavigate, useParams, NavigateFunction } from "react-router-dom";

export interface RouteComponentProps {
  navigate: NavigateFunction;
}

function withRouter(Component: React.ComponentType<any> | React.FC<any>) {
  function ComponentWithRouterProp(props: Record<string, unknown>) {
    const location = useLocation();
    const navigate = useNavigate();
    const params = useParams();

    return <Component {...props} location={location} navigate={navigate} params={params} />;
  }

  return ComponentWithRouterProp;
}

export default withRouter;
