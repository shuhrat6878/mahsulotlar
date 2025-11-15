// PagesBgr.jsx
export const PagesBgr = ({
    title = "Default Title",
    bg,
    height = "450px",
    textColor = "#274c5b",
    textSize = "70px",
    position = "center"
}) => {
    return (
        <section
            className="w-full bg-cover flex justify-center items-center"
            style={{
                backgroundImage: `url(${bg})`,
                height,
                backgroundPosition: position,
            }}
        >
            <h2
                className="font-bold"
                style={{
                    color: textColor,
                    fontSize: textSize,
                }}
            >
                {title}
            </h2>
        </section>
    );
};
