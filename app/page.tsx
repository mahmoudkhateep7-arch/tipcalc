"use client"

import { useEffect, useState } from "react"
import { AnimatePresence, motion } from 'motion/react'

export default function StopWatch() {
  const [total, settotal] = useState('')
  const [in1, setIn1] = useState('')
  const [in2, setIn2] = useState('')
  const [popup, setPopup] = useState(false)
  const [message, setMessage] = useState('')
  const handelSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault()
    const n1 = +in1.trim()
    const n2 = +in2.trim()
    if (isNaN(n1) || isNaN(n2)) {
      setPopup(true)
      setMessage('Enter Numbers Only')
      return

    }
    if (n1 <= 0 || n2 <= 0) {
      setMessage('pls fill all the fields ')

      setPopup(true)
      return
    }
    const t = n1 + (n2 * n1) / 100
    settotal(`$${t.toFixed(2)}`)


  }

  return (
    <section className={`  min-h-screen flex justify-center items-center px-5 py-10 ppp  `}>

      <div className={`w-100 p-4 text-black  box bg-white flex flex-col gap-3`}>
        <h3 className={`text-center text-3xl font-semibold`}>Tip Calculator</h3>
        <p className={`text-center `}>Enter the bill amount and the tip percentage to calculate the total</p>
        <form onSubmit={handelSubmit} className={`flex flex-col gap-4`}>
          <div className={`flex flex-col `}>
            <label className={`bg-black py-2 px-1 text-white`} htmlFor="in1">Bill Amount</label>
            <input onChange={(e) => { setIn1(e.target.value) }} value={in1} type="text" id={'in1'}
              className={`outline-0 border-0 bg-gray-500 px-4 py-2 text-white`} />
          </div>
          <div className={`flex flex-col`}>
            <label htmlFor="in2" className={`bg-black py-2 px-1 text-white`}>Tip Percentage</label>
            <input value={in2} onChange={(e) => { setIn2(e.target.value) }} type="text" id={`in2`}
              className={`bg-gray-500 outline-0 border-0 text-white px-4 py-2`}
            />
          </div>
          <button type={'submit'} className={`capitalize flex justify-center text-3xl cursor-pointer bg-green-500 py-2`}>calculate

          </button>
          <div className={`text-2xl`}>Totat:{total}</div>
        </form>
      </div>
      <AnimatePresence>
        {popup &&
          <motion.div
            key={'box'}

            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: .3 }}
            onClick={(e) => { if (e.target == e.currentTarget) { setPopup(false) } }}
            className={`fixed p-4 h-screen flex justify-center items-center bg-[#563f3fde] w-full`}>

            <div className={`w-100 relative flex justify-between items-center p-2 text-black bg-white`}>
              {/*  */}
              <div className={`text-2xl font-semibold`}>{message}</div>
              <div onClick={() => { setPopup(false) }} className={` top-4 cursor-pointer right-4 text-3xl bg-black text-white px-4 py-2`}>X</div>
            </div>
          </motion.div>}
      </AnimatePresence>







    </section>
  )
}