import React from "react"
import ContentLoader from "react-content-loader"

const Skeleton = (props) => (
    <ContentLoader
        speed={2}
        width={280}
        height={459}
        viewBox="0 0 280 459"
        backgroundColor="#f3f3f3"
        foregroundColor="#ecebeb"
        {...props}
    >
        <rect x="14" y="415" rx="3" ry="3" width="89" height="25" />
        <rect x="41" y="271" rx="3" ry="3" width="178" height="24" />
        <circle cx="126" cy="132" r="107" />
        <rect x="2" y="336" rx="0" ry="0" width="280" height="43" />
        <rect x="121" y="407" rx="20" ry="20" width="155" height="40" />
    </ContentLoader>
)

export default Skeleton