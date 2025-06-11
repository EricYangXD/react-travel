import React from "react";
import { Image, Typography } from "antd";
import { Link } from "react-router-dom";
import withRouter, { RouteComponentProps } from "../../utils/withRouter";

// export interface RouteComponentProps {
//   location: Record<string, unknown>;
//   navigate: () => void;
//   params: Record<string, unknown>;
// }

interface PropsType extends RouteComponentProps {
  id: string | number;
  size: "large" | "small";
  imageSrc: string;
  price: number | string;
  title: string;
}

export const ProductImageComponent: React.FC<PropsType> = ({
  id,
  size,
  imageSrc,
  price,
  title,
  // location,
  navigate,
  // params,
}) => {
  return (
    // <div onClick={() => history.push(`/detail/${id}`)}>
    <Link to={`/detail/${id}`}>
      {size === "large" ? (
        <Image src={imageSrc} height={285} width={460} />
      ) : (
        <Image src={imageSrc} height={120} width={228} />
      )}
      <div>
        <Typography.Text type="secondary">{title.slice(0, 25)}</Typography.Text>
        <Typography.Text type="danger" strong>
          ¥ {price} 起
        </Typography.Text>
      </div>
    </Link>
    // </div>
  );
};
export const ProductImage = withRouter(ProductImageComponent);
