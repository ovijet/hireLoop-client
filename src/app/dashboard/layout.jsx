import { DashBoardSidebar } from "../component/DashBoardSideber"

const dashBoard=({ children})=>{
    return(
       <div className="flex max-h-screen">
        <DashBoardSidebar/>
         <main className="flex-1">
            {children}
        </main>
       </div>
    )
}
export default dashBoard