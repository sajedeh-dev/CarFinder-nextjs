import styles from "./AllButton.module.css"
import Link from "next/link"

function AllButton() {
  return (
    <div className={styles.container}>
        <Link href="/cars">see all cars</Link>
    </div>
  )
}

export default AllButton