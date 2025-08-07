import Table from "../Components/Table/Table"

interface IRowData {
    name: string
    description: string
    bio: string
    money: number
}

const Businesses = () => {
    return (
        <div className="mt-4 h-full w-full">
            <Table<IRowData> id="table-businesses" rows={[]} columns={[]} />
        </div>
    )
}
export default Businesses
