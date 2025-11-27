import react from 'react'

const child=()=>{
    return(
        <>
        <h1> hellow child</h1>
        <p> my name is { props.myname}</p>
        <p> my age is {props.age} </p>
        </>
    )
}
export default child