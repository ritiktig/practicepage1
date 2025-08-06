import React from 'react'

const Bickelist = () => {
  return (
    <div>
      <div className='bikelist'>
   
      <select id="motorcycle" name="motorcycle" >
      <option value="" disabled selected>Choose a motorcycle</option>
        <option value="yamaha">Yamaha</option>
        <option value="honda">Honda</option>
        <option value="suzuki">Suzuki</option>
        <option value="kawasaki">Kawasaki</option>
    </select>
      </div>
    </div>
  )
}

export default Bickelist
