export default function CustomMethods() {
  const numbers = [1, 2, 3, 4, 5]

  // Custom map
  function myMap(arr, callback) {
    const result = []
    for (let i = 0; i < arr.length; i++) {
      result.push(callback(arr[i], i, arr))
    }
    return result
  }

  // Custom reduce
  function myReduce(arr, callback, initial) {
    let acc = initial
    for (let i = 0; i < arr.length; i++) {
      acc = callback(acc, arr[i])
    }
    return acc
  }

  const doubled = myMap(numbers, n => n * 2)
  const sum = myReduce(numbers, (a, b) => a + b, 0)
  const evens = myMap(numbers, n => n).filter(n => n % 2 === 0)

  return (
    <div className="card">
      <p>Original: {numbers.join(', ')}</p>
      <p>Doubled (map): {doubled.join(', ')}</p>
      <p>Sum (reduce): {sum}</p>
      <p>Filtered evens: {evens.join(', ')}</p>
    </div>
  )
}
