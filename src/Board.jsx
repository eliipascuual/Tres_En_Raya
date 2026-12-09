export default function Board(props) {
  return (
    <div>
      {props.values.map((rowValues, rowIndex) => {
        let row = rowValues.map((value, columnIndex) => {
          return <button key={columnIndex}>{value}</button>;
        });
        return <div key={rowIndex}>{row}</div>;
      })}
    </div>
  );
}