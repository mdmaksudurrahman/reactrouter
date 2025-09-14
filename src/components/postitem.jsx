import { useParams, useLocation } from "react-router";

const PostItem = () => {
    let params = useParams();
    let location = useLocation();

    


    return (
        <>
            <h1>Post ID {params.id}</h1>
        </>
    );
}

export default PostItem;