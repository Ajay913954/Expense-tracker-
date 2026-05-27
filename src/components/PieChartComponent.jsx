import {
    PieChart,
    Pie,
    Cell,
    Legend
} from "recharts";

function PieChartComponent({
    expenses
}) {

    const data = [

        {
            name: "Food",
            value:
                expenses
                    .filter(
                        (item) =>
                            item.category === "Food"
                    )
                    .reduce(
                        (a, b) =>
                            a + Number(b.price),
                        0
                    )
        },

        {
            name: "Entertainment",
            value:
                expenses
                    .filter(
                        (item) =>
                            item.category ===
                            "Entertainment"
                    )
                    .reduce(
                        (a, b) =>
                            a + Number(b.price),
                        0
                    )
        },

        {
            name: "Travel",
            value:
                expenses
                    .filter(
                        (item) =>
                            item.category === "Travel"
                    )
                    .reduce(
                        (a, b) =>
                            a + Number(b.price),
                        0
                    )
        }

    ];

    const COLORS = [
        "#A000FF",
        "#F5A623",
        "#F8E71C"
    ];

    return (

        <PieChart
            width={300}
            height={250}
        >

            <Pie
                data={data}
                dataKey="value"
                outerRadius={80}
            >

                {data.map((entry, index) => (

                    <Cell
                        key={index}
                        fill={
                            COLORS[index]
                        }
                    />

                ))}

            </Pie>

            <Legend />

        </PieChart>
    );
}

export default PieChartComponent;