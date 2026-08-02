import React,{useState} from 'react'

const App = () => {
  const [Num, setNum] = useState(10)
  const [username, setusername] = useState('mayuri')
  const [arr, setarr] = useState([1,2,3,4,5])

  function ChangeNum(){
    setNum (20)
    setusername('bhomi')
    setarr([10,20,30,40,50])
  }
  return (
    <div>
      <h1>value of num is {Num}
       <br />value of username is {username}
       <br />value of arr is {arr}</h1>
      <button onClick={ChangeNum}>click</button>
    </div>
  )
}

export default App
