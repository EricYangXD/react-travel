import React from "react";
import { List, Comment } from "antd";

interface PropsType {
  data: {
    author: string;
    avatar: string;
    content: string;
    datetime: string;
  }[];
}

export const ProductComments: React.FC<PropsType> = ({ data }) => {
  return (
    <List
      dataSource={data}
      itemLayout="horizontal"
      renderItem={(item) => (
        <li>
          <Comment author={item.author} avatar={item.avatar} content={item.content} datetime={item.datetime} />
        </li>
      )}
    />
  );
};
