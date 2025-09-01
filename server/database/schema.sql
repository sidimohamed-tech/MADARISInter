USE madarisinter;

create table user (
  id int unsigned primary key auto_increment not null,
  email varchar(255) not null unique,
  password varchar(255) not null
);

create table item (
  id int unsigned primary key auto_increment not null,
  code varchar(50) not null,
  designation varchar(255) not null,
  casier varchar(50),
  stock0 int default 0,
  stock1 int default 0,
  appro int default 0,
  image text,
  user_id int unsigned not null,
  foreign key(user_id) references user(id)
);

insert into user(id, email, password)
values
  (1, "jdoe@mail.com", "123456");


