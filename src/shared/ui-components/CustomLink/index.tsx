import {ComponentThemeWrapper} from "../../theme";

const CustomLink = ComponentThemeWrapper<{
    children: React.ReactNode;
    link: string;
    target: "" | "_blank";
}>((props) => {
    const { link, target, children } = props;
    const href = link?? "/"

    return (
        <link href={href}>
            <a
                target={target}
                rel="noopener noreferrer"
                style={{
                    display: "contents",
                    textDecoration: 'none'
                }}>
                {children}
            </a>
        </link>
    );
});

export default CustomLink;
