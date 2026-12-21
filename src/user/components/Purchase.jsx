import React, { useState, useEffect } from 'react'
import { getPurchasedBooksAPI } from '../../services/allAPI.js'

function Purchase() {

  const [purchasedBooks, setPurchasedBooks] = useState([])

  const getPurchasedBooks = async () => {
    const result = await getPurchasedBooksAPI()
    console.log(result)
    setPurchasedBooks(result.data)
  }

  useEffect(() => {
    getPurchasedBooks()
  }, [])

  return (
    <>
      <div className="p-10 my-15 shadow rounded">

        {purchasedBooks.length > 0 ?
          purchasedBooks.map((books) => (

            <div className="p-5 rounded mt-4 bg-gray-100">

              <div className="md:grid items-center grid-cols-[3fr_1fr]">

                <div className="px-4">

                  <h1 className="text-2xl">{books.title}</h1>

                  <h2 className="text-xl">{books.author}</h2>

                  <h3 className="text-lg text-blue-500">
                    $ {books.discountPrice}
                  </h3>

                  <p className="text-justify mt-5">
                    <span className="font-semibold">Abstract:</span>
                    {books.abstract}
                  </p>

                  <div className="flex mt-3">
                    <img
                      width="120px"
                      height="120px"
                      src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQRBc8aV51LoAW-ojgWljBWdsfAvBCylYcO8oUTAiPs6Pf6-2Aj4xraha0&s=10"
                      alt="purchase"
                    />
                  </div>

                </div>

                <div className="px-4 mt-4 md:mt-0">
                  <img
                    className="w-full"
                    src={books.imageURL}
                    alt={books.title}
                  />
                </div>

              </div>

            </div>

          ))
          :
          <p>No purchased books found</p>
        }

      </div>
    </>
  )
}

export default Purchase