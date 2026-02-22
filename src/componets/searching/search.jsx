import React , {useRef , useState}from 'react'
import './search.css'

export default function Search() {
    let input = useRef(null)
    let [link , setlink] = useState([])
    let handleclick = async()=>{
        let inputparts = input.current
        
        if(!inputparts.checkValidity()){
            inputparts.reportValidity()
            return
        }
        try {
            
            
            let  responce= await fetch('https://api.short.io/links',
                {
                    method: 'POST',
                    headers: {
                        "accept": 'application/json',
                        "content-type": 'application/json',
                        "authorization": "sk_7s6YoGfYWwenKapw"
                    }, body: JSON.stringify(
                        {
                            "originalURL" : inputparts.value,
                            domain: "hamada.short.gy"
                        }
                    )
                }
            )
            let data = await responce.json()
            setlink([...link,{originalurl : data.originalURL ,data : data.shortURL}])
            console.log(data)
        } 
        catch(err){
            console.error(err)
        }
    }
    let handlecopy = async(text)=>{
        try{
            await navigator.clipboard.writeText(text)
            alert('Copied ✔️')
        } catch{
            console.error('Error')
        }
    }
    return (
        
        <div className='py-5 parent relative z-10'>
            <div className='flex gap-4 justify-center mb-3'>
                <input required className='border focus:border-teal-500 bg-white  w-[60%] outline-0 p-2 rounded-sm invalid:border-red-500' ref={input} type="url" name="" id="link" placeholder='Shorten a link here...'/>
                <button className='bg-teal-500 text-white p-2 px-4 rounded-sm hover:bg-teal-300' onClick={handleclick}>Shorten it!</button>
            </div>
            <div className=' w-[80%] m-auto  rounded-sm'>
                <ul >
                    {link.map((item,index)=><li className='bg-white p-2 rounded-sm mb-2 md:flex justify-between' key={index}>
                        <span >{item.originalurl}</span>
                        <div>
                            <span className='text-teal-500'>{item.data}</span>
                            <button className='p-2 bg-teal-500 ml-2 rounded-md text-white hover:bg-teal-300' onClick={()=> handlecopy(item.data)}>Copy</button>
                        </div>
                    </li>)}
                </ul>
            </div>
        </div>
        
        
    )
}

