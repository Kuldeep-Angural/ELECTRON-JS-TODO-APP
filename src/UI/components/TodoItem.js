
const TodoItems = ({ entries, delete: deleteItem }) => {
  const createTasks = (item) => (
    <li onClick={() => deleteItem(item.key)} key={item.key}>
      {item.text}
    </li>
  );

  return <ul className="theList">{entries.map(createTasks)}</ul>;
};

export default TodoItems;
