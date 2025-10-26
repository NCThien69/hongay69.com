import IconRating from "..//assets/rating.png"
import IconRatingHalf from "..//assets/rating-half.png"
import ImgTemp from "..//assets/temp-1.jpg"
import IconPlay from "..//assets/play.png"
const Banner = () => {
  return (
    <div className="w-full h-[600px] bg-banner bg-center bg bg-no-repeat bg-cover
    relative ">
        <div className="absolute w-full h-full top-0 left-0 bg-black opacity-30"/>
        <div className="w-full h-full flex items-center justify-center
        space-x-[30px] p-4 relative z-20 "> 
            <div className="flex flex-col space-y-5 items-baseline w-[50%] pl-10 ">
               <p className="text-white bg-gradient-to-r from-red-700 to bg-pink-600 
            py-1 px-4  text-md " >
                TV Show
                </p>
                <div className="flex flex-col sapce-y-4">
                    <h2 className="text-white text-3xl font-bold">Cho Chu So Du</h2>
                    <div className="flex items-center space-x-3">
                        <img src = {IconRating} alt="rating"
                        className="w-8 h-8  "/>
                        <img src = {IconRating} alt="rating"
                        className="w-8 h-8  "/>
                        <img src = {IconRating} alt="rating"
                        className="w-8 h-8  "/>
                        <img src = {IconRating} alt="rating"
                        className="w-8 h-8  "/>
                        <img src = {IconRating} alt="rating"
                        className="w-8 h-8  "/>
                        <img src = {IconRatingHalf} alt="rating"
                        className="w-8 h-8  "/>
                    </div>
                </div> 
                <p className="text-white">
                    hongay69.com super gyat skibidi welcome sigma boy
                </p>
                <div className="flex items-center space-x-4">
                    <button className="text-white bg-slate-700 p-2 font-bold text-sm">Chi Tiết</button>
                    <button className="text-white bg-red-600 p-2 font-bold text-sm">Xem Phim</button>
                </div>
            </div>
            
            
            <div className="w-[50%] flex items-center justify-center ">
                <div className="w-[350px] h-[500px] relative group cursor-pointer ">
                    <img 
                        src= {ImgTemp}
                        alt="temp"
                        className="w-full h-full object-cover"
                    />
                    <div className="w-full h-full absolute top-0 left-0 flex items-center
                    justify-center backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 ease-in-out ">
                        <img src={IconPlay} alt="play" className="w-20 h-20"/>
                    </div>
                </div>
            </div>
        </div>
        
    </div>
  )
}

export default Banner