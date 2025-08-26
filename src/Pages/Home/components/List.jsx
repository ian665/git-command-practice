import React from "react";
import Items from "./Items.jsx";

const List = ({ listItems, deleteData}) => {
  return (
    <div className="List">
      {listItems.map((item) => {
        const { id, note, date, time} = item;
        return (
          <Items
            id={id}
            key={id}
            note={note}
            date={date}
            time={time}
            deleteData={deleteData}
          />
        );
      })}
    </div>
  );
};

export default List;
