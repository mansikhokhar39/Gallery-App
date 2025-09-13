// Write your code here.
import './index.css'

const ThumbnailItem = ({details, onChangeTab, isActive}) => {
  const {thumbnailUrl, thumbnailAltText, id} = details
  return (
    <li>
      <button
        className={isActive ? 'active-btn' : 'btn'}
        type="button"
        onClick={() => onChangeTab(id)}
      >
        <img src={thumbnailUrl} alt={thumbnailAltText} />
      </button>
    </li>
  )
}

export default ThumbnailItem