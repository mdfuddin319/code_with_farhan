-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Jul 14, 2025 at 08:48 AM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.1.25

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `job_portal`
--

-- --------------------------------------------------------

--
-- Table structure for table `admin_login`
--

CREATE TABLE `admin_login` (
  `admin_id` int(11) NOT NULL,
  `admin_user_name` varchar(100) NOT NULL,
  `admin_password` varchar(150) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=latin1 COLLATE=latin1_swedish_ci;

--
-- Dumping data for table `admin_login`
--

INSERT INTO `admin_login` (`admin_id`, `admin_user_name`, `admin_password`) VALUES
(1, 'admin', 'Artboy@#123');

-- --------------------------------------------------------

--
-- Table structure for table `jobregistration`
--

CREATE TABLE `jobregistration` (
  `id` int(50) NOT NULL,
  `name` varchar(50) NOT NULL,
  `phone` varchar(50) NOT NULL,
  `email` varchar(50) NOT NULL,
  `degree` varchar(50) NOT NULL,
  `refer` varchar(50) NOT NULL,
  `planguage` varchar(50) NOT NULL,
  `cv_doc` varchar(255) NOT NULL
) ENGINE=MyISAM DEFAULT CHARSET=latin1 COLLATE=latin1_swedish_ci;

--
-- Dumping data for table `jobregistration`
--

INSERT INTO `jobregistration` (`id`, `name`, `phone`, `email`, `degree`, `refer`, `planguage`, `cv_doc`) VALUES
(1, 'Demo User', '012345z6789', 'demo@user.com', 'BCA', '', 'Python, JAVA', 'Resume Template (1).pdf');

-- --------------------------------------------------------

--
-- Table structure for table `user_info`
--

CREATE TABLE `user_info` (
  `id` int(255) NOT NULL,
  `username` varchar(255) NOT NULL,
  `email` varchar(255) NOT NULL,
  `phone` varchar(255) NOT NULL,
  `password` varchar(255) NOT NULL,
  `cpassword` varchar(255) NOT NULL,
  `profile` varchar(255) DEFAULT NULL
) ENGINE=MyISAM DEFAULT CHARSET=latin1 COLLATE=latin1_swedish_ci;

--
-- Dumping data for table `user_info`
--

INSERT INTO `user_info` (`id`, `username`, `email`, `phone`, `password`, `cpassword`, `profile`) VALUES
(1, 'Demo User', 'demo@user.com', '7894561230', '$2y$10$OyHuG1587gLNTgdAdVYjaef0acCTvPqIQ1TdF6MVPvm69nC2mlzqS', '$2y$10$PR8FdqnLxpFb1DrqVyCUiuaMGK7CysYNq2w13/KnFrScbQPEFbPEe', 'profile2.png'),
(2, 'Test User', 'test@user.com', '9578463210', '$2y$10$vxn7XympnUwRNaDlWMbzT.iOw/1.QSV2YxCK5cG5TvHZfYFVQbbsK', '$2y$10$VUAjpHIiVVgpXn5ItOibu.nMce8x18pWnBvT1QAW0UCB0AklmVMo6', 'profile1.png'),
(3, 'Dummy User', 'dummy@user.com', '9784565465', '$2y$10$Eep9IuUpGHfqG5rvhKikQOffq4jdus296sVLPp0cSr/enTXoCXzNi', '$2y$10$BLx3QijTWzlgtTlhLk6I7.N0EMkRzseVVEoJRIlDkJ3se8o1/puZ6', 'profile0.png'),
(4, 'Demo Test', 'demo@test.com', '8945671237', '$2y$10$HsakELHCyLeSpfnjlRThIeRBEbyRWeVKMW1nKBVNdeuKayVPyPB.u', '$2y$10$brUJO4uOFlL/O78k1U83t.G2nPlKb0s/JZgqB0ihC4KBY9DHJUEWe', 'profile4.png');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `admin_login`
--
ALTER TABLE `admin_login`
  ADD PRIMARY KEY (`admin_id`);

--
-- Indexes for table `jobregistration`
--
ALTER TABLE `jobregistration`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `user_info`
--
ALTER TABLE `user_info`
  ADD PRIMARY KEY (`id`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `admin_login`
--
ALTER TABLE `admin_login`
  MODIFY `admin_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `jobregistration`
--
ALTER TABLE `jobregistration`
  MODIFY `id` int(50) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT for table `user_info`
--
ALTER TABLE `user_info`
  MODIFY `id` int(255) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
