import React from 'react'
import Adminheader from '../components/Adminheader'
import Adminsidebar from '../components/Adminsidebar'
import { FaBook, FaPeopleGroup, FaUser } from 'react-icons/fa6'
function Admindashboard() {
  return (
    <div>
      <Adminheader/>
      <div className="md:grid grid-cols-5 gap-2">
        <div className="col-span-1">
          <Adminsidebar/>
        </div>
        <div className="col-span-4 p-10">
{/* grid card */}
          <div className="md:grid grid-cols-3">
            {/* card 1 */}
            <div className="md:px-5 my-5 md:my-0">
              <div className="bg-orange-100 px-4 py-8 flex justify-center items-center text-5xl rounded">
                <FaBook/>
                <div className="text-center ms-10 md:ms-5">
                  <h3 className='text-lg'>Books</h3>
                                    <h3 className='text-2xl'>100+</h3>

                </div>
              </div>
            </div>
            {/* card 2 */}
            <div className="md:px-5 my-5 md:my-0">
              <div className="bg-orange-100 px-4 py-8 flex justify-center items-center text-5xl rounded">
                <FaUser/>
                <div className="text-center ms-10 md:ms-5">
                  <h3 className='text-lg'>Users</h3>
                                    <h3 className='text-2xl'>100+</h3>

                </div>
              </div>
            </div>
            {/* card 3 */}
            <div className="md:px-5 my-5 md:my-0">
              <div className="bg-orange-100 px-4 py-8 flex justify-center items-center text-5xl rounded">
                <FaPeopleGroup/>
                <div className="text-center ms-10 md:ms-5">
                  <h3 className='text-lg'>People</h3>
                                    <h3 className='text-2xl'>100+</h3>

                </div>
              </div>
            </div>
          </div>

{/* grid chart title */}
<div className="md:grid grid-cols-2 p-5 mt-10">
  <div className="font-bold">Book Purchase Ratio</div>
  <div className="font-bold">Growth Ratio-(Yearly)</div>

</div>
{/* grid chart */}
<div className="md:grid grid-cols-2 px-5 ">
  <div>
    {/* Book Purchase Ratio- bar chart */}
  </div>
<div>
    {/* Growth Ratio-(Yearly)- pie chart */}
  </div>
</div>


        </div>
      </div>
    </div>
  )
}

export default Admindashboard
