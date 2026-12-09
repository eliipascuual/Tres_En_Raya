import Square from './Square';

export default function Board(props) {
  return (
    <div>
      {props.values.map((rowValues, rowIndex) => {
        let row = rowValues.map((value, columnIndex) => {
          return (
            <Square
              key={rowIndex + "-" + columnIndex}
              rowIndex={rowIndex}
              columnIndex={columnIndex}
              value={value}
              boardClick={props.appClick}
            />
          );
        });
        return <div key={"row" + rowIndex}>{row}</div>;
      })}
    </div>
  );
}