import { useState } from 'react';
import './Sort.css'


const Sort = ({setSortParam}) => {
    const [openSort, setOpenSort] = useState(false);
    const [selectedSort, setSelectedSort] = useState({ name: 'популярности', sortProperty: 'rating' })
    const sortItems = [
        { name: 'популярности', sortProperty: 'rating' },
        { name: 'цене', sortProperty: 'price' },
        { name: 'алфавиту', sortProperty: 'title' }];

    const sortSelectHandler = (obj) => {
        setSelectedSort(obj)
        setSortParam(obj)
        setOpenSort(false);
    }
    return (
        <div className="sort">
            <div className="sort__selected__element" onClick={() => setOpenSort(!openSort)}>
                Сортировка по: <span>{selectedSort.name}</span>
            </div>
            {openSort
                ? <div className="sort__option">
                    {sortItems.map((obj, index) => (
                        <div onClick={() => sortSelectHandler(obj)} className="sort__item" key={index}>
                            {obj.name}
                        </div>
                    ))}


                </div>
                : null}



        </div>
    )
}
export default Sort;