function GameCard({game}){
return(
    <div className=" game-card">
   
    <img
    src={game.image}
    alt={game.name}
    className=" game-image"/>

    <div 
   className="game-info">
    <h3>{game.name}</h3>
    <p>{game.description}</p>
    <p>Category:{game.category}</p>
    <p>platform:{game.plateorm}</p>
    <h4>${game.price}</h4>
    </div>
    </div>
);
}
export default GameCard;




