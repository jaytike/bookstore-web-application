-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1:3306
-- Generation Time: Jan 18, 2025 at 05:45 AM
-- Server version: 9.1.0
-- PHP Version: 8.3.14

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `bookstore`
--

-- --------------------------------------------------------

--
-- Table structure for table `books`
--

DROP TABLE IF EXISTS `books`;
CREATE TABLE IF NOT EXISTS `books` (
  `id` int NOT NULL AUTO_INCREMENT,
  `bookname` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL,
  `description` text,
  `author` varchar(255) NOT NULL,
  `image` varchar(255) NOT NULL,
  `price` decimal(10,2) NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=MyISAM AUTO_INCREMENT=39 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Dumping data for table `books`
--

INSERT INTO `books` (`id`, `bookname`, `description`, `author`, `image`, `price`) VALUES
(31, 'Wings Of Fire ', 'Every common man who by his sheer grit and hard work achieves success should share his story with the rest for they may find inspiration and strength to go on, in his story. The \'Wings of Fire\' is one such autobiography by visionary scientist Dr. APJ Abdul Kalam, who from very humble beginnings rose to be the President of India. The book is full of insights, personal moments and life experiences of Dr. Kalam. It gives us an understanding on his journey of success. Dr. Kalam by narrating his life journey evokes the reader to identify with one’s inner fire and potential, for he was of the firm belief that each one of us was born with the strength and potential to make a tangible change in the world. How he inspired himself to achieve dreams and how he went about accomplishing so much is what the book captures nicely. The book recollects many anecdotes and stories from childhood, his time at school and college. The time spent at the Langley Research Center, NASA and Wallops Flight Facility gets a lot of attention. Personal tragedies have not been left out. The time when he lost his father and how he felt when conferred with many awards like the Padma Bhushan have been written in much detail. The second half of the book deals with Dr Kalam, the scientist who made a significant contribution in developing the countries guided missile program, a pioneering effort for the security of the nation. It\'s not with reason that he was nicknamed as the \'Missile Man of India\'. The book also contains 24 photographs at various stages of his life. Authored by Dr APJ Abdul Kalam and Mr. Arun Tiwari, the 180 page book \'The Wings of Fire\' was first published in the year 2000. Mr Tiwari is a well-known missile scientist who has worked with Dr. Kalam. Having become a bestseller, the book has even been translated into thirteen languages, which includes Chinese and French. About the Author Dr APJ Abdul Kalam from 2002 to 2007 served as the 11th President of India. Greatly admired all over India, he was a scientist by profession, who played a leading role in developing the country\'s missile program. From humble roots in Rameswaram, Tamil Nadu, Dr Kalam in an inspirational autobiography \'The Wings of Fire\' traces the rise and the mark he made in life. Mr. Arun Tiwari, a scientist, was a colleague of Dr Kalam.', 'by Arun Tiwari (Author) and A. P. J. Abdul Kalam (Author)', 'https://m.media-amazon.com/images/I/71KKZlVjbwL._SL1500_.jpg', 331.00),
(18, 'Little Women', 'A coming-of-age novel about the lives of four sisters growing up during the Civil War.', 'Louisa May Alcott', 'https://m.media-amazon.com/images/I/91ORJa-xI9L._SL1500_.jpg', 11.99),
(17, 'Anne of Green Gables', 'A novel about an imaginative girl who is mistakenly sent to live with two elderly siblings.', 'L.M. Montgomery', 'https://m.media-amazon.com/images/I/81NDwdjGwSL._SL1500_.jpg', 1000.99),
(16, 'The Secret Garden', 'A children\'s novel about a girl who discovers a hidden garden and transforms her life.', 'Frances Hodgson Burnett', 'https://m.media-amazon.com/images/I/718wCbSuE9L._SL1000_.jpg', 900.99),
(15, 'The Turn of the Screw', 'A gothic ghost story about a young governess who is hired to care for two children.', 'Henry James', 'https://m.media-amazon.com/images/I/71yOxsUrWkL._SL1487_.jpg', 12.99),
(14, 'The Island of Dr. Moreau', 'A science fiction novel about a shipwrecked sailor who discovers a strange island.', 'H.G. Wells', 'https://m.media-amazon.com/images/I/61+YL9uB-lL._SY466_.jpg', 13.99),
(13, 'The Invisible Man', 'A science fiction novel about a scientist who discovers the secret of invisibility.', 'H.G. Wells', 'https://m.media-amazon.com/images/I/71rRr4SUTeL._SY466_.jpg', 10.99),
(11, 'The War of the Worlds', 'A science fiction novel about a Martian invasion of Earth.', 'H.G. Wells', 'https://m.media-amazon.com/images/I/61KhhB9xy3L._AC_UY218_.jpg', 12.99),
(12, 'The Time Machine', 'A science fiction novel about a time traveler\'s journey to the year 802,701.', 'H.G. Wells', 'https://m.media-amazon.com/images/I/71+n2VSAiXS._AC_UY218_.jpg', 11.99),
(10, 'The Adventures of Sherlock Holmes', 'A collection of short stories about the famous detective Sherlock Holmes.', 'Sir Arthur Conan Doyle', 'https://m.media-amazon.com/images/I/71bSJV-oJbL._AC_UY218_.jpg', 14.99),
(9, 'The Count of Monte Cristo', 'A classic adventure novel about betrayal, revenge, and redemption.', 'Alexandre Dumas', 'https://m.media-amazon.com/images/I/61G+x4O65lL._AC_UY218_.jpg', 16.99),
(8, 'The Picture of Dorian Gray', 'A classic novel about vanity, morality, and the supernatural.', 'Oscar Wilde', 'https://m.media-amazon.com/images/I/81CNuKIIicL._AC_UY218_.jpg', 13.99),
(7, 'The Alchemist', 'A novel about a young shepherd\'s journey to fulfill his dreams.', 'Paulo Coelho', 'https://m.media-amazon.com/images/I/61HAE8zahLL._AC_UY218_.jpg', 12.99),
(6, 'The Lord of the Rings', 'A fantasy novel about a hobbit\'s quest to destroy the One Ring.', 'J.R.R. Tolkien', 'https://m.media-amazon.com/images/I/913sMwNHsBL._AC_UY218_.jpg', 19.99),
(4, 'The Catcher in the Rye', 'A coming-of-age novel about teenage angst and rebellion.', 'J.D. Salinger', 'https://m.media-amazon.com/images/I/7108sdEUEGL._AC_UY218_.jpg', 11.99),
(5, 'The Hunger Games', 'A dystopian novel about a deadly game where contestants must fight to survive.', 'Suzanne Collins', 'https://m.media-amazon.com/images/I/81zlHaEBHaS._AC_UY218_.jpg', 14.99),
(3, 'Pride and Prejudice', 'A classic romance novel about Elizabeth Bennet and Mr. Darcy.', 'Jane Austen', 'https://m.media-amazon.com/images/I/91fDvMK+aEL._AC_UY218_.jpg', 10.99),
(21, 'Atomic Habits', 'THE PHENOMENAL INTERNATIONAL BESTSELLER: OVER 1O MILLION COPIES SOLD WORLDWIDE  Transform your life with tiny changes in behaviour, starting now.  People think that when you want to change your life, you need to think big. But world-renowned habits expert James Clear has discovered another way. He knows that real change comes from the compound effect of hundreds of small decisions: doing two push-ups a day, waking up five minutes early, or holding a single short phone call.  He calls them atomic habits.  In this ground-breaking book, Clears reveals exactly how these minuscule changes can grow into such life-altering outcomes. He uncovers a handful of simple life hacks (the forgotten art of Habit Stacking, the unexpected power of the Two Minute Rule, or the trick to entering the Goldilocks Zone), and delves into cutting-edge psychology and neuroscience to explain why they matter. Along the way, he tells inspiring stories of Olympic gold medalists, leading CEOs, and distinguished scientists who have used the science of tiny habits to stay productive, motivated, and happy.  These small changes will have a revolutionary effect on your career, your relationships, and your life. ________________________________ A NEW YORK TIMES AND SUNDAY TIMES BESTSELLER  \'A supremely practical and useful book.\' Mark Manson, author of The Subtle Art of Not Giving A F*ck  \'James Clear has spent years honing the art and studying the science of habits. This engaging, hands-on book is the guide you need to break bad routines and make good ones.\' Adam Grant, author of Originals  \'Atomic Habits is a step-by-step manual for changing routines.\' Books of the Month, Financial Times  \'A special book that will change how you approach your day and live your life.\' Ryan Holiday, author of The Obstacle is the Way', 'by James Clear (Author)', 'https://m.media-amazon.com/images/I/81F90H7hnML._AC_UY218_.jpg', 525.00),
(2, 'The Great Gatsby', 'A novel about the American Dream and the excesses of the Roaring Twenties.', 'F. Scott Fitzgerald', 'https://m.media-amazon.com/images/I/817+192hZyS._AC_UY218_.jpg', 12.99),
(1, 'To Kill a Mockingbird', 'A classic novel about racial injustice and the loss of innocence in a small Alabama town.', 'Harper Lee', 'https://m.media-amazon.com/images/I/81gepf1eMqL._AC_UY218_.jpg', 15.99),
(20, 'Fahrenheit 451', 'A dystopian novel about a future society where books are banned and \'firemen\' burn them.', 'Ray Bradbury', 'https://m.media-amazon.com/images/I/71b674P2aKL._AC_UY218_.jpg', 12.99),
(22, 'Dopamine Detox', 'Reclaim your focus in 48 hours or less. Do you keep procrastinating? Do you feel restless and unable to focus on your work? Do you have trouble getting excited about major goals? If so, you might need a dopamine detox. In today’s world where distractions are everywhere, the ability to focus has become more and more difficult to achieve. We are constantly being stimulated, feeling restless, often without knowing why. When the time comes to work, we suddenly find an excess of other things to do. Instead of working toward our goals, we go for a walk, grab a coffee, or check our emails. Everything seems like a great idea—everything except the very things we should be doing. Do you recognize yourself in the above situation? If so, don’t worry. You’re simply overstimulated. Dopamine Detox will help you lower your level of stimulation and regain focus in 48 hours or less,so that you can tackle your key tasks. More specifically, in Dopamine Detox you’ll discover: what dopamine is and how it works; the main benefits of completing a dopamine detox; 3 simple steps to implement a successful detox in the next 48 hours; practical exercises to eliminate distractions and boost your focus; simple tools and techniques to avoid overstimulation and help you stay focused, and much more. Dopamine Detox is your must-read, must-follow guide to help you remove distractions so you can finally work on your goals with ease. If you like easy-to-understand strategies, practical exercises, and no-nonsense teaching, you will love this book.', 'by Thibaut Meurisse (Author)', 'https://m.media-amazon.com/images/I/712K3sdLlRL._SL1500_.jpg', 192.00),
(23, 'Immediate Action', 'Learn how to overcome procrastination in 7 days or less Do you keep putting things off to a tomorrow that never arrives? Do you tackle unimportant tasks first to avoid working on your most challenging ones? If so, \'Immediate Action\' is for you. Even the most productive people procrastinate. We all do it, but if you find yourself procrastinating more than is good for you, it might be time to do something about it. In this short practical guide, you’ll discover how to deal with procrastination more effectively—and in just seven days. More specifically, you’ll learn how to: Pinpoint the precise reasons you procrastinate (it’s not always what you think); develop a simple action plan to overcome your natural tendency to procrastinate; declutter your mind so that you can build momentum and move towards your goals with ease; eliminate distractions and build laser-sharp focus, and much more. Each day you’ll be provided with simple exercises to help you understand procrastination better and overcome it. At the end of the seven days, you’ll be equipped with a simple yet effective system to help you complete your most important tasks. So, are you ready to let go of procrastination and move toward your goals? If you like easy-to-understand strategies, practical exercises, and no-nonsense teaching, you will love this book.', 'by Thibaut Meurisse (Author)', 'https://m.media-amazon.com/images/I/61cYOukRvWL._SL1500_.jpg', 178.00),
(24, 'Finish What You Start', 'Finish What You Start is a unique deep-dive into the science of accomplishment, productivity, and getting things done. It takes a thorough look at why we are sometimes stuck, and gives detailed, step-by-step solutions we can start using today. Every phase of finishing and following through is covered, and even productivity pros will be able to learn something new. Above all else, this is a guide to understanding your brain and instincts better for optimal results. Learn proven techniques like Temptation Bundling; Understand inhibiting tactics and psychological roadblocks that are stopping you from reaching your true potential; Transform your life through productive habits and avoiding mental traps', 'by Peter Hollins (Author)', 'https://m.media-amazon.com/images/I/71m614-KA5L._SL1500_.jpg', 266.00),
(25, 'Source Code: My Beginnings', 'Source Code describes with unprecedented candour Bill Gates’ life from his childhood in Seattle to dropping out of Harvard aged 20 in 1975. Shortly afterwards he wrote, with Paul Allen, the programme which became the foundation of Microsoft and eventually for the entire software industry, changing the way the world works and lives.  Gates writes about the centrality of family to his life – his encouraging grandmother and ambitious parents, about struggles to fit in, his rebelliousness, and the impact on him of the death of his closest friend. We see his extraordinary mind developing as a teenager, his excitement about the rapidly emerging technology of computing, and the earliest signs of his phenomenal business acumen.', 'by Bill Gates (Author)', 'https://m.media-amazon.com/images/I/61ZFzH2xfVL._SL1500_.jpg', 1170.00),
(30, 'Too Good to Be True', 'From one of India\'s most-loved creators comes something new to fall in love with.  Avani\'s favourite thing to do is bury her nose in romance novels, but, honestly, life can\'t be trusted to make the stories real, right?  But in the bookstore where she works, a man walks in, straight out of the pages of her favourite love stories. Aman is hot, successful, seems to know what she\'s going to say before she\'s said it, and just cannot get enough of her. In short, he\'s perfect.  Then why is Avani losing her mind, ignoring the advice of her BFFs and trying to convince herself that he\'s just too good to be true?  Will Aman ever be able to figure her out? And will Avani allow him to?  Wickedly witty, tender and utterly relatable at every turn, Too Good to Be True by Prajakta Koli is the sparkling, true-blue, will-they-won\'t-they love story you\'ve been waiting for!', 'by Prajakta Koli (Author)', 'https://m.media-amazon.com/images/I/81pGO40uexL._SL1500_.jpg', 270.00),
(33, 'Many Ramayanas, Many Lessons', 'With countless retellings across Asia, spanning centuries, cultures and languages, the Ramayana has captured the imagination of generations. From oral traditions to ancient manuscripts and modern texts, these renderings offer countless perspectives on its characters, their situations and the lessons they impart. Did you know that in many folktales derived from the epic, Ravana\'s sister Surpanakha is portrayed as a victim of a spurned love rather than an aggressor? Or that there is no mention of the famous Lakshmana Rekha, the boundary drawn around Sita, in the Valmiki Ramayana, one of the oldest versions of the epic? Or that in the Thai and Tibetan versions, Sita is identified as Ravana\'s daughter, while in Central Asia\'s Khotani Ramayana she marries both Rama and Lakshmana?  In Many Ramayanas, Many Lessons, myth-master Anand Neelakantan weaves together riveting stories and insightful commentary to explore what Valmiki may have intended in his original narrative and how the epic has mutated and evolved over thousands of years, sometimes in unimaginable ways. He invites us to dive into its depths, reflect on its nuances and discover the versions that resonate most with us. After all, the Ramayana isn\'t just one story, reflecting a single truth-it is an enduring symbol of plurality and essential wisdom, and the merging of many truths.', 'by Anand Neelakantan (Author)', 'https://m.media-amazon.com/images/I/81iyN-GCw8L._SL1340_.jpg', 400.00),
(32, 'The World As I See It [Paperback] Albert Einstein', 'by Albert Einstein (Author)', '\"A man\'s actions are determined by necessity\" best known for his theory of relativity and contributions to theoretical Physics, Albert Einstein was awarded the Nobel Prize in Physics in 1921. His writings and research on quantum theory, wormholes and Ther', 'https://m.media-amazon.com/images/I/61C1ImwtE8L._SL1000_.jpg', 200.00),
(34, 'The Golden Road', 'The Golden Road : How Ancient India Transformed the World: FROM THE AWARD-WINNING, BESTSELLING AUTHOR AND CO-HOST OF THE CHART TOPPING EMPIRE PODCAST – A REVOLUTIONARY NEW HISTORY OF THE DIFFUSION OF INDIAN IDEAS ‘A master storyteller’ Sunday Times India is the forgotten heart of the ancient world For a millennium and a half, India was a confident exporter of its diverse civilisation, creating around it a vast empire of ideas. Indian art, religions, technology, astronomy, music, dance, literature, mathematics and mythology blazed a trail across the world, along a Golden Road that stretched from the Red Sea to the Pacific. William Dalrymple draws from a lifetime of scholarship to highlight India’s oft­forgotten position as the heart of ancient Eurasia. For the first time, he gives a name to this spread of Indian ideas that transformed the world. From the largest Hindu temple in the world at Angkor Wat to the Buddhism of China, from the trade that helped fund the Roman Empire to the creation of the numerals we use today (including zero), India transformed the culture and technology of its ancient world – and our world today as we know it. Praise for William Dalrymple and The Anarchy ‘A superb historian with a visceral understanding of India’ The Times ‘Magnificently readable, deeply researched and richly atmospheric’ Francis Wheen, Mail on Sunday', 'by Wlliam Dalrymple (Author)', 'https://m.media-amazon.com/images/I/81xogn0Q4LL._SL1500_.jpg', 640.00),
(35, '2024: The Election that Surprised India', '* Why did pollsters and pundits get the 2024 election forecasts so badly wrong?  * Why was the mainstream media narrative so one-sided?  * ⁠Why did the ‘char sau paar’ drumbeat for the Modi-led BJP not work on the ground?  * ⁠How did a Rahul Gandhi-led Congress stage a comeback?  * What changed so dramatically in the last five years?  * ⁠How does Team Modi-Shah operate?  * ⁠Was it really a free and fair election?  * ⁠What role did the enforcement agencies play?  * ⁠How did the battle for the states turn?  * ⁠Who really won and lost the 2024 election?  2024: The Election That Surprised India brings to life the inside story of a dramatic period in Indian politics and society. Every twist and turn is revealed in an exciting narrative on the tumultuous events of our times. Unsparing and uncompromising, this is an unputdownable account of power politics, the main characters and their role in influencing the headlines of our times. After the best-selling books on the 2014 and 2019 elections, Rajdeep Sardesai now takes a deep dive into India’s most bruising and polarized political battle and the many stories that shaped an extraordinary election verdict.', 'by Rajdeep Sardesai ', 'https://m.media-amazon.com/images/I/71urWNLELJL._SL1500_.jpg', 519.00),
(37, 'Trading Mastermind Book ', '★This Trading Mastermind book gets you ready to become a professional trader. Professional traders create and test trading strategy that tell them what to buy, when to buy when to sell and so on. ★ 84% of Individual Traders do not have their own strategies for trading in stock market. This book helps you learn, practice, and form your own trading strategies, backtest them and become an active trader in the market. ★ This is for those who want to get into trading psychology and create profitable trading strategies and systems. We start from absolute scratch with technical analysis, reading candlesticks and patterns, understanding Moving averages, Indicators, and Oscillators which give us buy/sell signals. All these together help you build a complete strategy. ★ You go through the entire process of creation of strategy - idea, documenting, Backtesting, Paper trade, Use in real markets. By the end of this, you will be in a position to trade independently. ★ This is one of the best trading books that will help you trade in stock market.', 'by Zebra Learn (Author)', 'https://m.media-amazon.com/images/I/818yZAoIEsL._SL1500_.jpg', 1350.00),
(38, 'Financial Modeling Handbook', 'This book is the ultimate tool for young finance professionals & aspirants looking to break into the financial industry. Learn to build financial models from scratch with our step-by-step guide. This book is not a theory book, it\'s a hands-on boot camp where you work on a real company and build a real financial model as you read. Detailed instructions, downloadable templates, and embedded video course make this book beginner-friendly and 100% actionable. Start with building a solid foundation, extracting raw data & understanding the balance sheet, income statement, and cash flow statements. Discounted cash flow (DCF) modeling and valuation techniques - key elements of a model. A must-read for young finance professionals and aspirants seeking a career in investment banking, financial analysis, and portfolio management. This book is the ultimate tool for young finance professionals & aspirants looking to break into the financial industry. Financial modeling is considered one of the key skills for any finance role especially because it helps take financial decisions & build strategies. Learn to build financial models from scratch with our step-by-step guide. This book is not a theory book, it\'s a hands-on boot camp where you work on a real company and build a real financial model as you read. Detailed instructions, downloadable templates, and embedded video course make this book beginner-friendly and 100% actionable. You start with building a solid foundation, extracting raw data & understanding the balance sheet, income statement, and cash flow statements. After that, you move to such as discounted cash flow (DCF) modeling and valuation techniques - key elements of a model. This book is a must-read for young finance professionals and aspirants seeking a career in investment banking, financial analysis, and portfolio management. Boost your resume and gain a competitive edge in the industry with the skills and knowledge gained from this book.', 'by Zebra Learn (Author)', 'https://m.media-amazon.com/images/I/813rNpXt4IL._SL1500_.jpg', 1350.00);

-- --------------------------------------------------------

--
-- Table structure for table `purchases`
--

DROP TABLE IF EXISTS `purchases`;
CREATE TABLE IF NOT EXISTS `purchases` (
  `id` int NOT NULL AUTO_INCREMENT,
  `user_email` varchar(255) DEFAULT NULL,
  `total_price` decimal(10,2) DEFAULT NULL,
  `payment_method` varchar(255) DEFAULT NULL,
  `purchase_date` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `address` varchar(100) DEFAULT NULL,
  `phone_no` varchar(15) DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=MyISAM AUTO_INCREMENT=22 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

DROP TABLE IF EXISTS `users`;
CREATE TABLE IF NOT EXISTS `users` (
  `id` int NOT NULL AUTO_INCREMENT,
  `username` varchar(255) NOT NULL,
  `email` varchar(100) NOT NULL,
  `password` varchar(255) NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `email` (`email`)
) ENGINE=MyISAM AUTO_INCREMENT=15 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`id`, `username`, `email`, `password`) VALUES
(14, 'jaytk', 'jaytike123@gmail.com', 'testpass_123'),
(13, 'admin', 'anyuse992@gmail.com', 'AdminPass123!');
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
