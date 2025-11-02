import Style from './brand.module.scss';
function BrandHover({ setCheck, type, position }) {
  return (
    <div
      className={Style.contentHover}
      style={
        position
          ? {
              position: 'absolute',
              left: '112%',
              top: '130%',
              width: '100%',
              height: '100%',
              zIndex: '5',
            }
          : {}
      }
    >
      <div
        className={Style.brands}
        onMouseEnter={() => setCheck(true)}
        onMouseLeave={() => setCheck(false)}
        style={{ width: 'auto' }}
      >
        <div
          className={Style.branding}
          style={
            position
              ? {
                  width: '60rem',
                  backgroundColor: '#ebebeb',
                  height: '44rem',
                  paddingLeft: '2rem',
                  boxShadow: '1px 5px 20px rgba(0, 0, 0, 0.2)',
                  borderRadius: '5px',
                }
              : {}
          }
        >
          {Array.from({ length: 6 }, (_, index) => index + 1).map((el) => (
            <Brands title={type} />
          ))}
        </div>
      </div>
    </div>
  );
}

function Brands({ title }) {
  return (
    <div className={Style.brand}>
      <h3>{title}</h3>
      <div>
        <span>smartphone</span>
        <span>andriod</span>
        <span>ios apple</span>
        <span>Basic phone</span>
        <span>5G mobile</span>
      </div>
    </div>
  );
}

export default BrandHover;
