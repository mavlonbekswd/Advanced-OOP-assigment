package battleship.model;

import java.util.ArrayList;
import java.util.Collections;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Objects;

/**
 * Owns placed ships and shot history on a square board.
 * Ships may not touch, including diagonally. Placement closes after the first shot.
 * Fleet composition is left to the game setup service.
 *
 * <p>OOP: Encapsulation and information hiding. The ships are private and are never
 * handed out, so the interface cannot read hidden positions and reveal them to the
 * player; only the history of shots already taken is exposed, as a copy.
 *
 * <p>OOP: Abstraction. This class is the single authority on what counts as a legal
 * placement and what a shot means, so the generator, controller and interface state
 * those rules nowhere (DRY).
 *
 * <p>OOP: Overloading. Two constructors give the standard 10 by 10 game board and an
 * arbitrary size used by tests.
 *
 * <p>OOP: Polymorphism. The shot history is declared as a Map and happens to be a
 * LinkedHashMap. Every method here works through the declared type and never asks
 * which one it really holds, so if the order shots were fired in ever stops
 * mattering the field can change and no other line has to.
 *
 * <p>OOP: Choice of collection. A Map from cell to outcome records shots, because
 * the duplicate-shot rule is a question of key presence; a LinkedHashMap preserves
 * the order in which the player fired.
 */
public final class Board {
    /** Rows and columns on the standard board required by the assignment. */
    public static final int DEFAULT_SIZE = 10;
    private final int size;
    private final List<Ship> ships = new ArrayList<>();
    private final Map<Coordinate, ShotResult> shots = new LinkedHashMap<>();

    /** Creates the standard 10 by 10 board. */
    public Board() { this(DEFAULT_SIZE); }

    /**
     * Creates a square board of the given size.
     *
     * @param size positive number of rows and columns
     * @throws IllegalArgumentException if size is not positive
     */
    public Board(int size) {
        if (size <= 0) throw new IllegalArgumentException("Board size must be positive");
        this.size = size;
    }

    /**
     * Returns the size of this board.
     *
     * @return number of rows and columns
     */
    public int getSize() { return size; }

    /**
     * Checks bounds, separation and whether setup is still open.
     * @param candidate ship to inspect
     * @return whether placement would succeed
     */
    public boolean canPlaceShip(Ship candidate) {
        Objects.requireNonNull(candidate, "Ship is required");
        if (!shots.isEmpty()) return false;
        for (Coordinate cell : candidate.getPositions()) {
            if (!cell.isWithin(size)) return false;
            for (Ship existing : ships) {
                for (Coordinate occupied : existing.getPositions()) {
                    if (Math.abs((long) cell.getRow() - occupied.getRow()) <= 1
                            && Math.abs((long) cell.getColumn() - occupied.getColumn()) <= 1) {
                        return false;
                    }
                }
            }
        }
        return true;
    }

    /**
     * Adds a fresh private copy, so external Ship mutations cannot affect play.
     * @param candidate ship whose type and locations are copied
     * @throws IllegalArgumentException for invalid placement
     */
    public void placeShip(Ship candidate) {
        if (!canPlaceShip(candidate)) throw new IllegalArgumentException("Invalid ship placement");
        ships.add(new Ship(candidate.getType(), candidate.getPositions()));
    }

    /**
     * Fires at a cell. Requires at least one placed ship; invalid input changes nothing.
     * @param cell zero-based location inside the board
     * @return new shot outcome, or ALREADY_SHOT for a duplicate
     * @throws IllegalArgumentException for out-of-bounds cells
     * @throws IllegalStateException when the board has no ships
     */
    public ShotResult fireAt(Coordinate cell) {
        Objects.requireNonNull(cell, "Cell is required");
        if (!cell.isWithin(size)) throw new IllegalArgumentException("Shot is outside the board");
        if (ships.isEmpty()) throw new IllegalStateException("Place ships before firing");
        if (shots.containsKey(cell)) return ShotResult.ALREADY_SHOT;
        ShotResult result = ShotResult.MISS;
        for (Ship ship : ships) {
            if (ship.registerHit(cell)) {
                result = ship.isSunk() ? ShotResult.SUNK : ShotResult.HIT;
                break;
            }
        }
        shots.put(cell, result);
        return result;
    }

    /**
     * Returns what the player has learned so far.
     *
     * @return immutable snapshot of shots; no hidden ship locations are exposed
     */
    public Map<Coordinate, ShotResult> getShots() {
        return Collections.unmodifiableMap(new LinkedHashMap<>(shots));
    }

    /**
     * Returns how many ships are on this board.
     *
     * @return number of placed ships
     */
    public int getShipCount() { return ships.size(); }

    /**
     * Returns how many ships have been destroyed.
     *
     * @return number of sunk ships
     */
    public int getSunkShipCount() {
        return (int) ships.stream().filter(Ship::isSunk).count();
    }

    /**
     * Reports the condition of each ship without saying where any of them are.
     *
     * <p>The interface needs this to list the fleet and cross ships off as they go
     * down. Handing out the ships themselves would hand out their squares, so each
     * one is reduced to a {@link ShipStatus}: its type, and whether it has sunk.
     *
     * @return a fixed snapshot, in the order the ships were placed
     */
    public List<ShipStatus> getFleetStatus() {
        List<ShipStatus> report = new ArrayList<>(ships.size());
        for (Ship ship : ships) {
            report.add(new ShipStatus(ship.getType(), ship.isSunk()));
        }
        return Collections.unmodifiableList(report);
    }

    /**
     * Reports whether the game on this board has been won.
     *
     * @return true only for a nonempty fleet with every ship sunk
     */
    public boolean allShipsSunk() {
        return !ships.isEmpty() && getSunkShipCount() == ships.size();
    }
}
