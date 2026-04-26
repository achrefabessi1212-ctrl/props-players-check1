import { players } from "../players";
import Playercard from "./Playercard"; 
const PlayerList = () => {
    return (
        <div className="d-flex flex-wrap justify-content-center gap-5">
            {players.map((player) => (
                <Playercard key={player.id} player={player} />
            ))}
        </div>

    ) };
    export default PlayerList;