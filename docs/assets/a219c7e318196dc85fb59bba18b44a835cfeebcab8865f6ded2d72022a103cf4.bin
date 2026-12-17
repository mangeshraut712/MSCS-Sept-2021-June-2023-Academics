package UI;

import java.awt.Color;
import java.awt.EventQueue;
import java.awt.Font;
import java.awt.Image;

import javax.swing.JFrame;
import javax.swing.JLabel;
import javax.swing.JPanel;
import javax.swing.JOptionPane;
import javax.swing.JTabbedPane;
import DB.CrimeDB_Functions;

import javax.swing.JDesktopPane;
import javax.swing.UIManager;
import javax.swing.JTextField;
import java.awt.event.MouseAdapter;
import java.awt.event.MouseEvent;
import java.sql.ResultSet;
import java.sql.SQLException;
import javax.swing.ImageIcon;
import javax.swing.JComboBox;
import javax.swing.JTextArea;
import javax.swing.JButton;

public class OfficerHome {

	private JFrame frmOfficerHome;
	private JTextField policeStationName;
	private JTextField title;
	private JTextField name;
	private JTextField mobile;
	private JTextField email;
	private JTextField firId;
	private JTextField textField_7;
	private JTextField city;
	private JTextField dateAdded;
	public static ResultSet rs;

	/**
	 * Launch the application.
	 */
	public static void main(String[] args) {
		EventQueue.invokeLater(new Runnable() {
			public void run() {
				try {
					OfficerHome window = new OfficerHome();
					window.frmOfficerHome.setVisible(true);
					window.frmOfficerHome.setSize(1650,1080);
					window.frmOfficerHome.setLocationRelativeTo(null);
				} catch (Exception e) {
					e.printStackTrace();
				}
			}
		});
	}

	/**
	 * Create the application.
	 * @throws SQLException 
	 * @throws ClassNotFoundException 
	 */
	public OfficerHome() throws ClassNotFoundException, SQLException {
		initialize();
	}

	/**
	 * Initialize the contents of the frame.
	 * @throws SQLException 
	 * @throws ClassNotFoundException 
	 */
	private void initialize() throws ClassNotFoundException, SQLException {
		CrimeDB_Functions db = new CrimeDB_Functions();
		frmOfficerHome = new JFrame();
		
		frmOfficerHome.getContentPane().setBackground(Color.WHITE);
		frmOfficerHome.getContentPane().setLayout(null);
		
		JPanel panel = new JPanel();
		panel.setBackground(new Color(25, 25, 112));
		panel.setBounds(0, -118, 300, 1080);
		frmOfficerHome.getContentPane().add(panel);
		panel.setLayout(null);
		
		JLabel lblCrimeInvestigationSystem = new JLabel("CRIME INVESTIGATION ");
		lblCrimeInvestigationSystem.setBounds(36, 147, 252, 31);
		lblCrimeInvestigationSystem.setForeground(new Color(255, 255, 255));
		panel.add(lblCrimeInvestigationSystem);
		lblCrimeInvestigationSystem.setFont(new Font("Chandas", Font.BOLD, 16));
		
		JLabel label = new JLabel("________________________________________________");
		label.setBounds(36, 166, 276, 31);
		label.setFont(new Font("Dialog", Font.BOLD, 10));
		label.setForeground(new Color(255, 255, 255));
		panel.add(label);
		
		JLabel lblFir = new JLabel("* FIR");
		lblFir.setFont(new Font("Chilanka", Font.BOLD, 14));
		lblFir.setForeground(new Color(255, 255, 255));
		lblFir.setBackground(new Color(255, 255, 255));
		lblFir.setBounds(36, 236, 99, 15);
		panel.add(lblFir);
		
		JLabel lblCriminals = new JLabel("* Criminals");
		lblCriminals.addMouseListener(new MouseAdapter() {
			@Override
			public void mouseClicked(MouseEvent e) {
			OfficerCriminals.main(null);
			frmOfficerHome.setVisible(false);

				
			}
		});
		lblCriminals.setFont(new Font("Chilanka", Font.BOLD, 14));
		lblCriminals.setForeground(new Color(255, 255, 255));
		lblCriminals.setBounds(36, 266, 139, 15);
		panel.add(lblCriminals);
		
		JLabel lblCases = new JLabel("* Cases");
		lblCases.addMouseListener(new MouseAdapter() {
			@Override
			public void mouseClicked(MouseEvent e) {
				Officercase.main(null);
				frmOfficerHome.setVisible(false);

				
			}
		});
		lblCases.setFont(new Font("Chilanka", Font.BOLD, 14));
		lblCases.setForeground(new Color(255, 255, 255));
		lblCases.setBounds(36, 293, 70, 15);
		panel.add(lblCases);
		
		JLabel userProfile = new JLabel("");
		userProfile.setFont(new Font("Tahoma", Font.PLAIN, 15));
		userProfile.setForeground(Color.WHITE);
		userProfile.setText(Officerlogin.userProfile);
		userProfile.setBounds(36, 758, 214, 31);
		panel.add(userProfile);
		
		
		
		JLabel lblLogOut = new JLabel("Log out");
		lblLogOut.addMouseListener(new MouseAdapter() {
			@Override
			public void mouseClicked(MouseEvent e) {
				Officerlogin.main(null);
				JOptionPane.showMessageDialog(frmOfficerHome, "Succesfully Logout.");

				frmOfficerHome.setVisible(false);

				
			}
		});
		lblLogOut.setToolTipText("Bck to Officer login login?");
		lblLogOut.setFont(new Font("Chilanka", Font.BOLD, 13));
		lblLogOut.setBounds(1266, 12, 70, 15);
		frmOfficerHome.getContentPane().add(lblLogOut);
		
		JTabbedPane tabbedPane = new JTabbedPane(JTabbedPane.TOP);
		tabbedPane.setBackground(UIManager.getColor("Menu.acceleratorForeground"));
		tabbedPane.setBounds(353, 12, 895, 600);
		frmOfficerHome.getContentPane().add(tabbedPane);
		Image im = new ImageIcon(this.getClass().getResource("/assets/fir.jpg")).getImage();
		
		JDesktopPane desktopPane = new JDesktopPane();
		desktopPane.setBackground(Color.WHITE);
		tabbedPane.addTab("Create FIR", null, desktopPane, null);
		
		JLabel lblPoliceStationName = new JLabel("* Police Station Name ");
		lblPoliceStationName.setFont(new Font("Chilanka", Font.BOLD, 13));
		lblPoliceStationName.setBounds(52, 54, 174, 21);
		desktopPane.add(lblPoliceStationName);
		
		JLabel lblSubject = new JLabel("* Subject");
		lblSubject.setFont(new Font("Chilanka", Font.BOLD, 13));
		lblSubject.setBounds(52, 87, 80, 15);
		desktopPane.add(lblSubject);
		
		JLabel lblComplaintUder = new JLabel("* Complaint under ACT");
		lblComplaintUder.setFont(new Font("Chilanka", Font.BOLD, 13));
		lblComplaintUder.setBounds(52, 114, 174, 15);
		desktopPane.add(lblComplaintUder);
		
		JLabel lblName = new JLabel("* Name ");
		lblName.setFont(new Font("Chilanka", Font.BOLD, 13));
		lblName.setBounds(52, 141, 70, 15);
		desktopPane.add(lblName);
		
		JLabel lblAddress = new JLabel("* Address");
		lblAddress.setFont(new Font("Chilanka", Font.BOLD, 13));
		lblAddress.setBounds(52, 179, 154, 15);
		desktopPane.add(lblAddress);
		
		JLabel lblCity = new JLabel("* City Area");
		lblCity.setFont(new Font("Chilanka", Font.BOLD, 13));
		lblCity.setBounds(52, 247, 126, 15);
		desktopPane.add(lblCity);
		
		JLabel lblPhone = new JLabel("* Phone");
		lblPhone.setFont(new Font("Chilanka", Font.BOLD, 13));
		lblPhone.setBounds(52, 313, 70, 15);
		desktopPane.add(lblPhone);
		
		JLabel lblEmail = new JLabel("* Email ");
		lblEmail.setFont(new Font("Chilanka", Font.BOLD, 13));
		lblEmail.setBounds(52, 340, 70, 15);
		desktopPane.add(lblEmail);
		
		policeStationName = new JTextField();
		policeStationName.setBounds(244, 53, 413, 19);
		desktopPane.add(policeStationName);
		policeStationName.setColumns(10);
		
		title = new JTextField();
		title.setBounds(244, 83, 271, 19);
		desktopPane.add(title);
		title.setColumns(10);
		
		name = new JTextField();
		name.setBounds(243, 137, 272, 19);
		desktopPane.add(name);
		name.setColumns(10);
		
		mobile = new JTextField();
		mobile.setBounds(244, 309, 271, 19);
		desktopPane.add(mobile);
		mobile.setColumns(10);
		
		email = new JTextField();
		email.setBounds(244, 336, 271, 19);
		desktopPane.add(email);
		email.setColumns(10);
		
		//int act[]= {301,302,303,304};
		//Using array set of combobox is not working till ....we will fix this problem .
		JComboBox<Integer> act = new JComboBox<>();
		act.setBounds(244, 107, 261, 24);
		desktopPane.add(act);
		act.addItem(0);
		act.addItem(301);
		act.addItem(302);
		act.addItem(303);
				
				JLabel lblNewLabel = new JLabel("FIR label");
				lblNewLabel.setBounds(675, 35, 203, 169);
				desktopPane.add(lblNewLabel);
				lblNewLabel.setIcon(new ImageIcon(im));
				
				JLabel lblDetails = new JLabel("* Details");
				lblDetails.setFont(new Font("Chilanka", Font.BOLD, 13));
				lblDetails.setBounds(52, 378, 70, 15);
				desktopPane.add(lblDetails);
				
				JTextArea details = new JTextArea();
				details.setToolTipText("Enter Here");
				details.setBackground(Color.LIGHT_GRAY);
				details.setBounds(244, 376, 413, 76);
				desktopPane.add(details);
				
				JTextArea address = new JTextArea();
				address.setToolTipText("Enter here");
				address.setBackground(Color.LIGHT_GRAY);
				address.setBounds(244, 168, 413, 51);
				desktopPane.add(address);
				
				JButton btnSubmit = new JButton("Submit");
				btnSubmit.addMouseListener(new MouseAdapter() {
					@Override
					public void mouseClicked(MouseEvent e) {
						//create the fir
						String firIdString = firId.getText().trim();
						String policeSN = policeStationName.getText().trim();
						String titles = title.getText().trim();
						String acts = act.getSelectedItem().toString();
						String caseName = name.getText().trim();
						String Address = address.getText().trim();
						String dateAdd = dateAdded.getText().trim();
						String city1 = city.getText().trim();
						String phone = mobile.getText().trim();
						String Email = email.getText().trim();
						String detail = details.getText().trim();

						if (!FormValidator.isNotBlank(firIdString) || !FormValidator.isNotBlank(policeSN)
							|| !FormValidator.isNotBlank(titles) || !FormValidator.isNotBlank(caseName)
							|| !FormValidator.isNotBlank(Address) || !FormValidator.isNotBlank(dateAdd)
							|| !FormValidator.isNotBlank(city1) || !FormValidator.isNotBlank(phone)) {
							JOptionPane.showMessageDialog(frmOfficerHome, "Please fill all required FIR fields");
							return;
						}
						if (!FormValidator.isNumeric(firIdString)) {
							JOptionPane.showMessageDialog(frmOfficerHome, "FIR ID must be numeric");
							return;
						}

						if (!FormValidator.isValidDate(dateAdd)) {
							JOptionPane.showMessageDialog(frmOfficerHome, "Date must be in DD/MM/YYYY format");
							return;
						}

						if (!FormValidator.isValidMobile(phone)) {
							JOptionPane.showMessageDialog(frmOfficerHome, "Phone must contain 10-15 digits");
							return;
						}

						if (FormValidator.isNotBlank(Email) && !FormValidator.isValidEmail(Email)) {
							JOptionPane.showMessageDialog(frmOfficerHome, "Enter a valid email address");
							return;
						}

						if ("0".equals(acts)) {
							JOptionPane.showMessageDialog(frmOfficerHome, "Please select a valid ACT");
							return;
						}

						try {
							if(db.create_fir(firIdString, policeSN, titles, acts, caseName, Address, dateAdd, city1, phone, Email, detail)) {
								JOptionPane.showMessageDialog(frmOfficerHome, "FIR created successfully!");
							}
						} catch (SQLException e1) {
							// TODO Auto-generated catch block
							JOptionPane.showMessageDialog(frmOfficerHome, "FIR id already exists!");
							e1.printStackTrace();
						}
					}
				});
				btnSubmit.setForeground(Color.WHITE);
				btnSubmit.setBackground(Color.BLUE);
				btnSubmit.setFont(new Font("Chilanka", Font.BOLD, 14));
				btnSubmit.setBounds(244, 458, 117, 25);
				desktopPane.add(btnSubmit);
				
				JLabel lblFirId = new JLabel("* FIR ID");
				lblFirId.setFont(new Font("Chilanka", Font.BOLD, 13));
				lblFirId.setBounds(52, 22, 70, 15);
				desktopPane.add(lblFirId);
				
				firId = new JTextField();
				firId.setBounds(244, 22, 114, 19);
				desktopPane.add(firId);
				firId.setColumns(10);
				
				city = new JTextField();
				city.setBounds(244, 245, 195, 21);
				desktopPane.add(city);
				city.setColumns(10);
				
				dateAdded = new JTextField();
				dateAdded.setColumns(10);
				dateAdded.setBounds(244, 277, 114, 19);
				desktopPane.add(dateAdded);
				
				JLabel label_1 = new JLabel("DD/MM/YYYY");
				label_1.setFont(new Font("Dialog", Font.PLAIN, 11));
				label_1.setBounds(373, 279, 99, 15);
				desktopPane.add(label_1);
				
				JLabel lblDate = new JLabel("* Date");
				lblDate.setFont(new Font("Dialog", Font.BOLD, 13));
				lblDate.setBounds(52, 280, 126, 15);
				desktopPane.add(lblDate);
				
						
						JDesktopPane desktopPane_1 = new JDesktopPane();
						tabbedPane.addTab("Search FIR", null, desktopPane_1, null);
						
						JLabel lblHelloUser = new JLabel("* Hello user You can search FIR stored among the Database .");
						lblHelloUser.setForeground(Color.GREEN);
						lblHelloUser.setBackground(Color.GREEN);
						lblHelloUser.setFont(new Font("Chilanka", Font.BOLD, 14));
						lblHelloUser.setBounds(48, 80, 517, 15);
						desktopPane_1.add(lblHelloUser);
						
						JLabel lblEnterFirId = new JLabel("Enter FIR ID ");
						lblEnterFirId.setFont(new Font("Chilanka", Font.BOLD, 13));
						lblEnterFirId.setBounds(58, 129, 115, 15);
						desktopPane_1.add(lblEnterFirId);
						
						textField_7 = new JTextField();
						textField_7.setBounds(172, 125, 205, 19);
						desktopPane_1.add(textField_7);
						textField_7.setColumns(10);
						
						JButton btnNewButton = new JButton("Search");
						btnNewButton.addMouseListener(new MouseAdapter() {
							@Override
							public void mouseClicked(MouseEvent arg0) {
								String firId = textField_7.getText().trim();
									if (!FormValidator.isNumeric(firId)) {
									JOptionPane.showMessageDialog(frmOfficerHome, "Enter a numeric FIR ID to search");
										return;
									}
									try {
									rs = db.search_fir(firId);
									if(rs == null) {
										JOptionPane.showMessageDialog(frmOfficerHome, "FIR not found");
									}else {
										frmOfficerHome.setVisible(false);
										FIRdisplay.main(null);
									}
								} catch (SQLException e) {
									// TODO Auto-generated catch block
									JOptionPane.showMessageDialog(frmOfficerHome, "Server not responding");
									e.printStackTrace();
								}
							}
						});
						btnNewButton.setForeground(Color.WHITE);
						btnNewButton.setBackground(Color.BLUE);
						btnNewButton.setBounds(416, 122, 117, 25);
						desktopPane_1.add(btnNewButton);
						
						JLabel lblOr = new JLabel("OR");
						lblOr.setForeground(Color.RED);
						lblOr.setFont(new Font("FreeSerif", Font.BOLD, 17));
						lblOr.setBounds(230, 201, 70, 15);
						desktopPane_1.add(lblOr);
						
						JLabel lblSelectAct = new JLabel("Select ACT");
						lblSelectAct.setBounds(58, 304, 98, 15);
						desktopPane_1.add(lblSelectAct);
						
						JComboBox<Integer> comboBox_2 = new JComboBox<>();
							comboBox_2.setBounds(172, 299, 205, 24);
							comboBox_2.addItem(0);
							comboBox_2.addItem(301);
							comboBox_2.addItem(302);
							comboBox_2.addItem(303);
							desktopPane_1.add(comboBox_2);

							JButton btnSearch = new JButton("Search");
							btnSearch.addMouseListener(new MouseAdapter() {
								
								public void mouseClicked(MouseEvent e) {
									String selectedAct = comboBox_2.getSelectedItem().toString();
									if ("0".equals(selectedAct)) {
										JOptionPane.showMessageDialog(frmOfficerHome, "Select an ACT before searching");
										return;
									}
									try {
										rs = db.search_all_fir(selectedAct);
										if (rs == null) {
											JOptionPane.showMessageDialog(frmOfficerHome, "No FIR found for ACT " + selectedAct);
										} else {
											frmOfficerHome.setVisible(false);
											FIRdisplay.main(null);
										}
									} catch (SQLException ex) {
										JOptionPane.showMessageDialog(frmOfficerHome, "Server not responding");
										ex.printStackTrace();
									}
								}
							});
							btnSearch.setForeground(Color.WHITE);
							btnSearch.setBackground(Color.BLUE);
							btnSearch.setBounds(416, 299, 117, 25);
							desktopPane_1.add(btnSearch);
		
	
	
		
		
		frmOfficerHome.setTitle("Officer home ");
		frmOfficerHome.setBounds(100, 100, 1366, 732);
		frmOfficerHome.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
	}
}
