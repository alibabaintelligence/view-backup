import Table from "../Components/Table/Table"

interface IRowData {
    name: string
    description: string
    bio: string
    money: number
}

const Clients = () => {
    return (
        <div className="mt-4 h-full w-full">
            <Table<IRowData> id="table-clients" rows={[]} columns={[]} />
        </div>
    )
}
export default Clients
