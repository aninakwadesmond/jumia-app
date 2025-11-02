import Style from './drop.module.scss';

function Dropdown({ children, width, keyValue, active, setActive }) {
  return (
    <div className={Style.dropdown} style={width ? { width: `${width}%` } : {}}>
      {children}
    </div>
  );
}

export default Dropdown;
