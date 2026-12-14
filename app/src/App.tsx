import { useState } from 'react'
import { Link, Routes, Route, useParams } from 'react-router-dom'
import { useMachines } from './useMachines'
import type { Machine } from './types'

type SortOrder =
  | 'default'
  | 'price-asc'
  | 'price-desc'
  | 'weight-asc'
  | 'weight-desc'

function MachineRow({ machine }: { machine: Machine }) {
  return (
    <tr>
      <td>
        <Link to={`/item/${machine.id}`}>
          {machine.name}
        </Link>
      </td>
      <td>{machine.type}</td>
      <td>{machine.weight_kg} kg</td>
      <td>{machine.price_day} €</td>
      <td>{machine.available_from}</td>
      <td>{machine.accessories?.join(', ') || 'None listed'}</td>
    </tr>
  )
}

function MachineDetails({ machines }: { machines: Machine[] }) {
  const { id } = useParams()
  const machine = machines.find(item => String(item.id) === id)

  if (!machine) {
    return (
      <section>
        <h1>Machine not found</h1>
        <Link to="/">Back to machines</Link>
      </section>
    )
  }

  return (
    <section>
      <h1>{machine.name}</h1>
      <p>Type: {machine.type}</p>
      <p>Weight: {machine.weight_kg} kg</p>
      <p>Price per day: {machine.price_day} €</p>
      <p>Available from: {machine.available_from}</p>
      <p>
        Accessories: {machine.accessories?.join(', ') || 'None listed'}
      </p>
      <p>
        <a href="../contact.html">Booking enquiries</a>
      </p>
      <Link to="/">Back to machines</Link>
    </section>
  )
}

function App() {
  const [search, setSearch] = useState('')
  const [sortOrder, setSortOrder] =
    useState<SortOrder>('default')

  const {
    data,
    isPending,
    isError,
    isFetching,
    isPaused,
    failureCount,
    refetch,
  } = useMachines()

  const machines = data?.items ?? []

  const filteredMachines = machines.filter(machine =>
    `${machine.name} ${machine.type}`
      .toLowerCase()
      .includes(search.trim().toLowerCase())
  )

  // Week 5 client change request: price and weight sorting
  const sortedMachines = [...filteredMachines].sort((a, b) => {
    switch (sortOrder) {
      case 'price-asc':
        return a.price_day - b.price_day

      case 'price-desc':
        return b.price_day - a.price_day

      case 'weight-asc':
        return a.weight_kg - b.weight_kg

      case 'weight-desc':
        return b.weight_kg - a.weight_kg

      default:
        return 0
    }
  })

  return (
    <>
      <header>
        <p className="brand">Kone-Kallio Oy</p>

        <nav aria-label="Main navigation">
          <ul>
            <li><a href="../index.html">Home</a></li>
            <li><a href="../about.html">About</a></li>
            <li><Link to="/" aria-current="page">Machines</Link></li>
            <li><a href="../contact.html">Contact</a></li>
          </ul>
        </nav>
      </header>

      <main aria-busy={isFetching}>

        {isPaused && (
          <p role="status">
            No network connection. Waiting to reconnect.
          </p>
        )}

        {isPending && (
          <>
            <h1>Rental machines</h1>
            <p role="status">
              {failureCount > 0
                ? 'Could not load machines. Retrying...'
                : 'Loading machines...'}
            </p>
          </>
        )}

        {isError && (
          <>
            {!data && <h1>Rental machines</h1>}
            <p role="alert">
              Could not load machines. Please try again.
            </p>

            <button
              type="button"
              disabled={isFetching}
              onClick={() => void refetch()}
            >
              Try again
            </button>
          </>
        )}

        {isFetching && !isPending && (
          <p role="status">Updating machines...</p>
        )}

        {data && (
          <Routes>
            <Route
              path="/"
              element={
                <section>
                  <h1>Rental machines</h1>

                  <p>
                    Compare machines by weight, daily price
                    and availability.
                  </p>

                  <div className="machine-controls">
                    <div>
                      <label htmlFor="machineSearch">
                        Search machines by name or type
                      </label>

                      <input
                        id="machineSearch"
                        type="search"
                        placeholder="Search machines..."
                        value={search}
                        onChange={event =>
                          setSearch(event.target.value)
                        }
                      />
                    </div>

                    <div>
                      <label htmlFor="machineSort">
                        Sort machines by
                      </label>

                      <select
                        id="machineSort"
                        value={sortOrder}
                        onChange={event =>
                          setSortOrder(
                            event.target.value as SortOrder
                          )
                        }
                      >
                        <option value="default">
                          Default order
                        </option>

                        <option value="price-asc">
                          Price: Low to high
                        </option>

                        <option value="price-desc">
                          Price: High to low
                        </option>

                        <option value="weight-asc">
                          Weight: Lightest first
                        </option>

                        <option value="weight-desc">
                          Weight: Heaviest first
                        </option>
                      </select>
                    </div>
                  </div>

                  <p role="status">
                    Showing {sortedMachines.length} of {machines.length} machines.
                  </p>

                  {sortedMachines.length === 0 && (
                    <p>No machines found.</p>
                  )}

                  {sortedMachines.length > 0 && (
                    <div className="table-wrapper">
                      <table>
                        <caption>
                          Rental machines from the course API
                        </caption>

                        <thead>
                          <tr>
                            <th scope="col">Machine</th>
                            <th scope="col">Type</th>
                            <th scope="col">Weight</th>
                            <th scope="col">Price per day</th>
                            <th scope="col">Available from</th>
                            <th scope="col">Accessories</th>
                          </tr>
                        </thead>

                        <tbody>
                          {sortedMachines.map(machine => (
                            <MachineRow
                              key={machine.id}
                              machine={machine}
                            />
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </section>
              }
            />

            <Route
              path="/item/:id"
              element={<MachineDetails machines={machines} />}
            />

            <Route
              path="*"
              element={
                <section>
                  <h1>Page not found</h1>
                  <Link to="/">Back to machines</Link>
                </section>
              }
            />
          </Routes>
        )}
      </main>

      <footer>
        <p>Kone-Kallio Oy | Kurikka, Finland</p>
      </footer>
    </>
  )
}

export default App