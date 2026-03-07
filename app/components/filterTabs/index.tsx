import { TaskFilter } from '@/app/types/task'
import React from 'react'

type FilterTabsProps = {
    currentFilter:TaskFilter;
    onChangeFilter:(filter:TaskFilter) => void;
}

const filters: TaskFilter[] = ['all','pending','completed']

const FilterTabs = ({currentFilter,onChangeFilter}: FilterTabsProps) => {
  return (
    <div style={{
        display:'flex',
        gap:'10px',
        marginBottom: '20px',
    }}>
        {
            filters.map((filter) => {
                const isActive = currentFilter === filter
                return (
                    <button style={{backgroundColor:isActive?"yellow": ""}} key={filter} onClick={() => onChangeFilter(filter)}>
                        {filter.toUpperCase()}


                    </button>
                )
            })

        }

       
      
    </div>
  )
}

export default FilterTabs;
