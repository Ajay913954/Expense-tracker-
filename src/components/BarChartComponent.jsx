import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    Tooltip
} from "recharts";

function BarChartComponent({
    expenses
}) {

    const data = [

        {
            category: "Food",
            amount:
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
            category: "Entertainment",
            amount:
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
            category: "Travel",
            amount:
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

    return (

        <BarChart
            width={350}
            height={300}
            data={data}
            layout="vertical"
        >

            <XAxis type="number" />

            <YAxis
                type="category"
                dataKey="category"
            />

            <Tooltip />

            <Bar
                dataKey="amount"
                fill="#8784d8"
            />

        </BarChart>
    );
}

export default BarChartComponent;