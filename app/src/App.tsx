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

function readPreference(key: string): string {
  try {
    return localStorage.getItem(`kone-kallio-${key}`) ?? ''
  } catch {
    return ''
  }
}

function savePreference(key: string, value: string) {
  try {
    localStorage.setItem(`kone-kallio-${key}`, value)
  } catch {
    // Continue when storage is unavailable.
  }
}

function getSavedSortOrder(): SortOrder {
  const saved = readPreference('machine-sort')

  switch (saved) {
    case 'price-asc':
    case 'price-desc':
    case 'weight-asc':
    case 'weight-desc':
      return saved

    default:
      return 'default'
  }
}

function MachineRow({ machine }: { machine: Machine }) {
  return (
    <tr>
      <th scope="row">
        <Link to={`/item/${machine.id}`}>
          {machine.name}
        </Link>
      </th>

      <td>{machine.type}</td>
      <td>{machine.weight_kg} kg</td>
      <td>{machine.price_day} €</td>
      <td>{machine.available_from}</td>

      <td>
        {machine.accessories?.join(', ') || 'None listed'}
      </td>
    </tr>
  )
}

function MachineDetails({ machines }: { machines: Machine[] }) {
  const { id } = useParams()

  const machine = machines.find(
    item => String(item.id) === id
  )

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
  const [search, setSearch] = useState(
    () => readPreference('machine-search')
  )

  const [sortOrder, setSortOrder] =
    useState<SortOrder>(getSavedSortOrder)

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

  // Week 5 client change request:
  // Sort machines by price and weight.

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
        <a href="../index.html">
          <img
            src="../images/logo.png"
            alt="Kone-Kallio Oy machine rental"
            width="200"
          />
        </a>

        <p>
          Building and garden machines for rent in Kurikka
        </p>

        <nav aria-label="Main navigation">
          <ul>
            <li>
              <a href="../index.html">Home</a>
            </li>

            <li>
              <a href="../about.html">About us</a>
            </li>

            <li>
              <Link to="/" aria-current="page">
                Machines
              </Link>
            </li>

            <li>
              <a href="../contact.html">Contact</a>
            </li>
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
                <>
                  <h1>Rental machines</h1>

                  <p>
                    Compare machines by weight, daily price
                    and availability. Contact us to confirm
                    prices and book a machine.
                  </p>

                  <section>
                    <h2>Find a machine</h2>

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
                          onChange={event => {
                            const value = event.target.value

                            setSearch(value)

                            savePreference(
                              'machine-search',
                              value
                            )
                          }}
                        />
                      </div>

                      <div>
                        <label htmlFor="machineSort">
                          Sort machines by
                        </label>

                        <select
                          id="machineSort"
                          value={sortOrder}
                          onChange={event => {
                            const value =
                              event.target.value as SortOrder

                            setSortOrder(value)

                            savePreference(
                              'machine-sort',
                              value
                            )
                          }}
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
                      <p>
                        {machines.length === 0
                          ? 'No rental machines are available right now.'
                          : 'No machines match your search.'}
                      </p>
                    )}

                    {sortedMachines.length > 0 && (
                      <div
                        className="table-wrapper"
                        tabIndex={0}
                        role="region"
                        aria-label="Rental machines table"
                      >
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

                  <section>
                    <h2>Ready to rent?</h2>

                    <p>
                      Contact us to confirm machine availability,
                      rental dates and delivery options.
                    </p>

                    <a href="../contact.html">
                      Contact us for booking
                    </a>
                  </section>
                </>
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
        <p>Kone-Kallio Oy · Kurikka</p>

        <p>
          <a href="../contact.html">
            Contact information
          </a>
        </p>

        <p>
          <a href="../contact.html#hours">
            Opening hours
          </a>
        </p>

        <p>
          <small>
            &copy; 2026 Kone-Kallio Oy. Student project,
            SEAMK Client side programming.
          </small>
        </p>
      </footer>
    </>
  )
}

export default App