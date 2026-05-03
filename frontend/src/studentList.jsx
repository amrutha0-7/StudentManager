import {Fragment} from 'react'
export function StudentList(props)
{
    return (
        <>{
        props.data.map((item) => {
            return(
                <Fragment key={item._id}>
            <li >
                <ul>{item.name}</ul>
                <ul>{item.email}</ul>
                <ul>{item.course}</ul>
            </li>
            <button type="button" onClick={()=>{props.onUpdate(item)}}>Update</button>
            <button type="button" onClick={()=>{props.onDelete(item)}}>Delete</button>
            </Fragment>
            )
        })}
           
        </>
    )
}