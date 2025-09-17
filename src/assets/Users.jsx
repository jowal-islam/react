import { use } from "react"
import Plant from "./Plant"
export default function Users ({fetchUsers}){
    const users = use(fetchUsers)
    const plants = users.plants
    return (
        <div>
            {
                plants.map(plant => <Plant key={plant.id} plant={plant}></Plant>)
            }
        </div>
    )
}