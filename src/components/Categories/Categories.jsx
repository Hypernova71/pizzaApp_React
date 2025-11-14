
import './Categories.css'

const categorArr = ['Все', 'Мясные', 'Вегетарианская', 'Гриль', 'Острые', 'Закрытые']

const Categories = ({ activeCategoryIndex, setActiveCategoryIndex }) => {
    return (
        <div className="categories">
            {/* <div className="categories__item">Все</div> */}
            {categorArr.map((item, index) => {
                return <div className={activeCategoryIndex === index ? 'categories__item active' : 'categories__item'}
                    key={index}
                    onClick={() => setActiveCategoryIndex(index)}
                >{item}</div>
            })}
        </div>
    )
}
export default Categories;