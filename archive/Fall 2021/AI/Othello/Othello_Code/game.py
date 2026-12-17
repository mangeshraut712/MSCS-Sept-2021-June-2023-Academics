from rules import PLAYER_NAMES


class Player:

    def choose_move(self, state):
        raise NotImplementedError


class Game:

    def __init__(self, initial_state, player1, player2):
        self.initial_state = initial_state
        self.players = [player1, player2]

    def play(self):
        state = self.initial_state.clone()
        states = [state]
        while not state.game_over():
            # Display the current state in the console:
            print("\nCurrent state, " + PLAYER_NAMES[state.nextPlayerToMove] + " to move:")
            print(state)
            # Get the move from the player:
            player = self.players[state.nextPlayerToMove]
            move = player.choose_move(state)
            print("Pass" if move is None else move)
            state = state.applyMoveCloning(move)
            states.append(state)
        print("\n*** Final winner: " + state.winner() +" ***" )
        print(state)
        return states
