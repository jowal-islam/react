export default function Post({post}){
    const {body, id, title, userId} = post;
    return (
        <div>
            <h4>{title}</h4>
            <h5>{userId}</h5>
        </div>
    )
}