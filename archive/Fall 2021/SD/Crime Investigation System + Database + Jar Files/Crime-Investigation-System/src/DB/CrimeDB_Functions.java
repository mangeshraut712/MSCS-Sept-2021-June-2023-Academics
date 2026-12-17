package DB;

import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import javax.sql.rowset.CachedRowSet;
import javax.sql.rowset.RowSetProvider;

public class CrimeDB_Functions {
	public static Connection con = null;
	private static final String DEFAULT_DB_URL = "jdbc:mysql://localhost:3306/crimeinvestigations?useSSL=false";
	private static final String LEGACY_DB_URL = "jdbc:mysql://localhost:3306/CrimeInvestigations?useSSL=false";
	private static final String DB_URL = System.getenv().getOrDefault("CRIME_DB_URL", DEFAULT_DB_URL);
	private static final String DB_USER = System.getenv().getOrDefault("CRIME_DB_USER", "root");
	private static final String DB_PASS = System.getenv().getOrDefault("CRIME_DB_PASS", "");

	//database connection initialization
	public CrimeDB_Functions() throws ClassNotFoundException, SQLException {
		initializeConnection();
	}

	private static synchronized void initializeConnection() throws ClassNotFoundException, SQLException {
		Class.forName("com.mysql.cj.jdbc.Driver"); //lib name
		if (con != null && !con.isClosed()) {
			return;
		}
		try {
			con = DriverManager.getConnection(DB_URL, DB_USER, DB_PASS);
		} catch (SQLException ex) {
			if (!DB_URL.equals(LEGACY_DB_URL)) {
				con = DriverManager.getConnection(LEGACY_DB_URL, DB_USER, DB_PASS);
			} else {
				throw ex;
			}
		}
	}

	private Connection requireConnection() throws SQLException {
		if (con == null || con.isClosed()) {
			try {
				initializeConnection();
			} catch (ClassNotFoundException ex) {
				throw new SQLException("Unable to load MySQL driver", ex);
			}
		}
		return con;
	}

	private CachedRowSet toCachedRowSet(ResultSet rs) throws SQLException {
		CachedRowSet rowSet = RowSetProvider.newFactory().createCachedRowSet();
		rowSet.populate(rs);
		return rowSet;
	}
	
	//get Profile name
	public String getProfileName(String username) throws SQLException {
		try (PreparedStatement login = requireConnection().prepareStatement("SELECT name FROM police_officer WHERE username = ?")) {
			login.setString(1, username);
			try (ResultSet rs = login.executeQuery()) {
				if (rs.next()) {
					return rs.getString("name");
				}
			}
		}

		try (PreparedStatement stationLogin = requireConnection().prepareStatement("SELECT username FROM police_station WHERE username = ?")) {
			stationLogin.setString(1, username);
			try (ResultSet rs = stationLogin.executeQuery()) {
				if (rs.next()) {
					return rs.getString("username");
				}
			}
		}
		return null;
	}
	
	
	//police station login
	public boolean police_station_login(String username,
										String password) throws SQLException {
		try (PreparedStatement login = requireConnection().prepareStatement("SELECT password FROM police_station WHERE username = ?")) {
			login.setString(1, username);
			try (ResultSet rs = login.executeQuery()) {
				if (rs.next()) {
					String pass = rs.getString("password"); //fetching password from the database
					return pass != null && pass.equals(password); //allow the user to login
				}
			}
		}
		return false; //return login status
	}
	
	//police officer login
	public boolean police_officer_login(String username,
										String password) throws SQLException {
		try (PreparedStatement login = requireConnection().prepareStatement("SELECT password FROM police_officer WHERE username = ?")) {
			login.setString(1, username);
			try (ResultSet rs = login.executeQuery()) {
				if (rs.next()) {
					String pass = rs.getString("password"); //fetching password from the database
					return pass != null && pass.equals(password); //allow the user to login
				}
			}
		}
		return false; //return login status
	}
	
	//register police officer
	public String police_officer_register( String police_stationID,
									   String name,
									   String post,
									   String mobile,
									   String address,
									   String username,
									   String password) throws SQLException {
		//see if the username already exists in the system
		try (PreparedStatement checkUser = requireConnection().prepareStatement("SELECT 1 FROM police_officer WHERE username = ?")) {
			checkUser.setString(1, username);
			try (ResultSet rs = checkUser.executeQuery()) {
				if (rs.next()) {
					return "User already exists."; //could not register
				}
			}
		}

		//insert all the registration values
		try (PreparedStatement register = requireConnection().prepareStatement(
				"INSERT INTO police_officer(police_stationId, name, post, mobile, address, username, password) values(?,?,?,?,?,?,?)")) {
			register.setString(1, police_stationID);
			register.setString(2, name);
			register.setString(3, post);
			register.setString(4, mobile);
			register.setString(5, address);
			register.setString(6, username);
			register.setString(7, password);
			register.executeUpdate();
		}

		return "Registeration Successful";  //return final message
	}
	
	//create fir 
	public boolean create_fir(  String firId,
								String policeStationName,
								String title,
								String act,
								String name,
								String address,
								String dateAdded,
								String city,
								String mobile,
								String email,
								String details ) throws SQLException {
		try (PreparedStatement create = requireConnection().prepareStatement(
				"INSERT INTO fir(firId, policeStationName, title, act, name, address, dateAdded, city, mobile, email, details) values(?,?,?,?,?,?,?,?,?,?,?)")) {
			create.setString(1, firId);
			create.setString(2, policeStationName);
			create.setString(3, title);
			create.setString(4, act);
			create.setString(5, name);
			create.setString(6, address);
			create.setString(7, dateAdded);
			create.setString(8, city);
			create.setString(9, mobile);
			create.setString(10, email);
			create.setString(11, details);
			return create.executeUpdate() > 0;
		}
	}
	
	//search if fir exists
	public ResultSet search_fir(String firID) throws SQLException {
		//query to select the record
		try (PreparedStatement search = requireConnection().prepareStatement("SELECT * FROM fir WHERE firId = ?")) {
			search.setString(1, firID);
			try (ResultSet rs = search.executeQuery()) {
				CachedRowSet rowSet = toCachedRowSet(rs);
				if (rowSet.next()) {
					return rowSet;
				}
				return null;
			}
		}
	}
	

	//search fir and return ResultSet
	public ResultSet search_all_fir(String act) throws SQLException{
		try (PreparedStatement search = requireConnection().prepareStatement("SELECT * FROM fir WHERE act = ? ORDER BY firId DESC")) {
			search.setString(1, act);
			try (ResultSet rs = search.executeQuery()) {
				CachedRowSet rowSet = toCachedRowSet(rs);
				if (rowSet.next()) {
					return rowSet;
				}
				return null;
			}
		}
	}
	
	//delete fir
	public boolean delete_fir(String firId) throws SQLException {
		try (PreparedStatement delete = requireConnection().prepareStatement("DELETE FROM fir WHERE firId = ?")) {
			delete.setString(1, firId);
			return delete.executeUpdate() > 0;
		}
	}
	
	//create case
	public boolean create_case(String caseId,
							   String firId,
							   String dateEnter,
							   String place,
							   String objects,
							   String typeOfCrime,
							   String details) throws SQLException {
		try (PreparedStatement create = requireConnection().prepareStatement(
				"INSERT INTO cases(caseId, firId, dateEnter, place, objects, typeOfCrime, details) values(?,?,?,?,?,?,?)")) {
			create.setString(1, caseId);
			create.setString(2, firId);
			create.setString(3, dateEnter);
			create.setString(4, place);
			create.setString(5, objects);
			create.setString(6, typeOfCrime);
			create.setString(7, details);
			return create.executeUpdate() > 0;
		}
	}
	
	//search case
	public ResultSet search_case(String caseId) throws SQLException {
		try (PreparedStatement search = requireConnection().prepareStatement("SELECT * FROM cases WHERE caseId = ?")) {
			search.setString(1, caseId);
			try (ResultSet rs = search.executeQuery()) {
				return toCachedRowSet(rs);
			}
		}
	}
	
	//delete case
	public boolean delete_case(String caseId) throws SQLException {
		try (PreparedStatement delete = requireConnection().prepareStatement("DELETE FROM cases WHERE caseId = ?")) {
			delete.setString(1, caseId);
			return delete.executeUpdate() > 0;
		}
	}
	
	//create criminal
	public boolean create_criminal(	String criminalId,
									String name,
									String address,
									String city,
									String mstatus,
									String gender,
									String weight,
									String height,
									String dateArrest,
									String dateRelease,
									String dateBirth,
									String bplace,
									String occupation,
									String act) throws SQLException {
		try (PreparedStatement create = requireConnection().prepareStatement(
				"INSERT INTO criminal(criminalId, name, address, city, mstatus, gender, weight, height, dateArrest, dateRelease, dateBirth, bplace, occupation, act) values(?,?,?,?,?,?,?,?,?,?,?,?,?,?)")) {
			create.setString(1, criminalId);
			create.setString(2, name);
			create.setString(3, address);
			create.setString(4, city);
			create.setString(5, mstatus);
			create.setString(6, gender);
			create.setString(7, weight);
			create.setString(8, height);
			create.setString(9, dateArrest);
			create.setString(10, dateRelease);
			create.setString(11, dateBirth);
			create.setString(12, bplace);
			create.setString(13, occupation);
			create.setString(14, act);
			return create.executeUpdate() > 0;
		}
	}
	
	//search criminal
	public ResultSet search_criminal(String criminalId) throws SQLException {
		try (PreparedStatement search = requireConnection().prepareStatement("SELECT * FROM criminal WHERE criminalId = ?")) {
			search.setString(1, criminalId);
			try (ResultSet rs = search.executeQuery()) {
				return toCachedRowSet(rs);
			}
		}
	}
		
	//delete criminal
	public boolean delete_criminal(String criminalId) throws SQLException {
		try (PreparedStatement delete = requireConnection().prepareStatement("DELETE FROM criminal WHERE criminalId = ?")) {
			delete.setString(1, criminalId);
			return delete.executeUpdate() > 0;
		}
	}
}
